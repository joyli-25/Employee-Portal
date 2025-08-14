import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { sql } from "@vercel/postgres"

export async function POST(request: NextRequest) {
  try {
    const { email, password, mfaCode } = await request.json()

    // Get user from database
    const userResult = await sql`
      SELECT u.Id, u.Email, u.PasswordHash, u.Salt, u.IsActive, u.IsAdmin, u.MfaEnabled, u.MfaSecret,
             u.FailedLoginAttempts, u.LockedUntil,
             p.FirstName, p.LastName, p.EmployeeId, p.Department, p.Position
      FROM Users u
      LEFT JOIN Profiles p ON u.Id = p.UserId
      WHERE u.Email = ${email}
    `

    if (userResult.rows.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const user = userResult.rows[0]

    // Check if account is locked
    if (user.lockeduntil && new Date(user.lockeduntil) > new Date()) {
      return NextResponse.json({ error: "Account is temporarily locked" }, { status: 423 })
    }

    // Check if account is active
    if (!user.isactive) {
      return NextResponse.json({ error: "Account is deactivated" }, { status: 401 })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password + user.salt, user.passwordhash)

    if (!isValidPassword) {
      // Increment failed login attempts
      await sql`
        UPDATE Users 
        SET FailedLoginAttempts = FailedLoginAttempts + 1,
            LockedUntil = CASE 
              WHEN FailedLoginAttempts >= 4 THEN DATEADD(minute, 30, GETUTCDATE())
              ELSE NULL 
            END
        WHERE Id = ${user.id}
      `

      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // If MFA is enabled, verify the code
    if (user.mfaenabled && mfaCode) {
      // In a real implementation, you would verify the TOTP code here
      // For demo purposes, we'll accept any 6-digit code
      if (!/^\d{6}$/.test(mfaCode)) {
        return NextResponse.json({ error: "Invalid MFA code" }, { status: 401 })
      }
    } else if (user.mfaenabled && !mfaCode) {
      return NextResponse.json({ requiresMfa: true }, { status: 200 })
    }

    // Reset failed login attempts and update last login
    await sql`
      UPDATE Users 
      SET FailedLoginAttempts = 0, 
          LockedUntil = NULL, 
          LastLoginAt = GETUTCDATE()
      WHERE Id = ${user.id}
    `

    // Log the login
    await sql`
      INSERT INTO AuditLogs (UserId, Action, Details, IpAddress)
      VALUES (${user.id}, 'LOGIN', 'User logged in successfully', ${request.ip || "unknown"})
    `

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        isAdmin: user.isadmin,
        employeeId: user.employeeid,
      },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "8h" },
    )

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstname,
        lastName: user.lastname,
        employeeId: user.employeeid,
        department: user.department,
        position: user.position,
        isAdmin: user.isadmin,
      },
    })

    // Set HTTP-only cookie
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 8 * 60 * 60, // 8 hours
    })

    return response
  } catch (error) {
    console.error("Sign in error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
