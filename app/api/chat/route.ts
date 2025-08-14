import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@vercel/postgres"

export async function POST(request: NextRequest) {
  try {
    const { message, userId } = await request.json()

    // Store user message
    await sql`
      INSERT INTO ChatMessages (UserId, Message, IsFromUser)
      VALUES (${userId}, ${message}, 1)
    `

    // Generate AI response (simplified for demo)
    const response = generateAIResponse(message)

    // Store AI response
    await sql`
      INSERT INTO ChatMessages (UserId, Message, Response, IsFromUser)
      VALUES (${userId}, ${message}, ${response}, 0)
    `

    return NextResponse.json({ response })
  } catch (error) {
    console.error("Chat error:", error)
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 })
  }
}

function generateAIResponse(message: string): string {
  const input = message.toLowerCase()

  // Enhanced AI responses with more context
  if (input.includes("hr") || input.includes("human resources")) {
    return "For HR-related questions, you can contact our HR department at hr@company.com or call ext. 1234. Common HR topics include benefits, leave policies, employee handbook questions, and performance reviews. Is there a specific HR topic you'd like help with?"
  }

  if (input.includes("policy") || input.includes("policies")) {
    return "You can find all company policies in the Documentation section of your portal. Key policies include: Code of Conduct, Remote Work Policy, Data Security Guidelines, Leave Policy, and Expense Reimbursement Policy. Would you like me to help you navigate to a specific policy?"
  }

  if (input.includes("training") || input.includes("course")) {
    return "Check your Trainings section for available courses. You currently have mandatory security training due by July 31st, and optional leadership development courses available. Training completion is tracked automatically and certificates are issued upon successful completion."
  }

  if (input.includes("expense") || input.includes("reimbursement")) {
    return "To submit expenses: 1) Go to Expenses section, 2) Click 'Add Expense', 3) Fill in details and attach receipts, 4) Submit for approval. Processing typically takes 3-5 business days. Maximum limits: Meals $50/day, Travel varies by destination."
  }

  if (input.includes("attendance") || input.includes("time off") || input.includes("leave")) {
    return "For attendance: Use the Attendance section to mark daily attendance. For time off requests: Submit through the same section at least 2 weeks in advance. Sick leave can be reported same-day. Your current leave balance is available in your profile."
  }

  if (input.includes("password") || input.includes("login") || input.includes("mfa")) {
    return "For login issues: 1) Try 'Forgot Password' on login page, 2) Ensure MFA device is working, 3) Clear browser cache. For MFA setup, go to Profile > Security Settings. Contact IT support at it-support@company.com or ext. 5678 if issues persist."
  }

  if (input.includes("colleague") || input.includes("employee") || input.includes("directory")) {
    return "To find colleagues: Use the search function in the main navigation or ask me for specific department information. I can help you find contact details, department structures, or connect you with the right person for your needs."
  }

  // Default helpful response
  return "I'm here to help! I can assist with HR policies, training programs, expense reporting, attendance tracking, finding colleagues, technical support, and general workplace questions. What specific area would you like help with?"
}
