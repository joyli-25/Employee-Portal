"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, Send, X, Bot, User } from "lucide-react"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm your AI assistant. I can help you with HR questions, company policies, finding colleagues, and more. How can I assist you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(
      () => {
        const botResponse = generateBotResponse(inputValue)
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: botResponse,
          isUser: false,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
        setIsTyping(false)
      },
      1000 + Math.random() * 2000,
    )
  }

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    if (input.includes("hr") || input.includes("human resources")) {
      return "For HR-related questions, you can contact our HR department at hr@company.com or call ext. 1234. Common HR topics include benefits, leave policies, and employee handbook questions."
    }

    if (input.includes("policy") || input.includes("policies")) {
      return "You can find all company policies in the Documentation section of your portal. Key policies include: Code of Conduct, Remote Work Policy, Data Security Guidelines, and Leave Policy."
    }

    if (input.includes("training") || input.includes("course")) {
      return "Check your Trainings section for available courses. You have mandatory security training due by July 31st. Would you like me to help you navigate to the training section?"
    }

    if (input.includes("expense") || input.includes("reimbursement")) {
      return "To submit expenses, go to the Expenses section in your dashboard. Make sure to attach receipts and categorize your expenses properly. Typical processing time is 3-5 business days."
    }

    if (input.includes("attendance") || input.includes("time off")) {
      return "You can mark attendance and request time off in the Attendance section. For sick leave, make sure to notify your manager and update your status in the system."
    }

    if (input.includes("password") || input.includes("login")) {
      return "For password issues, try the 'Forgot Password' link on the login page. If you're still having trouble, contact IT support at it-support@company.com or ext. 5678."
    }

    if (input.includes("colleague") || input.includes("employee") || input.includes("find")) {
      return "You can search for colleagues in the company directory. Use the search function in the main navigation or ask me for specific department information."
    }

    if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
      return "Hello! I'm here to help you with any questions about the employee portal, company policies, or general workplace information. What would you like to know?"
    }

    if (input.includes("help") || input.includes("support")) {
      return "I can help you with: 🔹 HR policies and procedures 🔹 Training and development 🔹 Expense reporting 🔹 Attendance tracking 🔹 Finding colleagues 🔹 Technical support 🔹 Company announcements. What specific area interests you?"
    }

    // Default responses
    const defaultResponses = [
      "I understand you're asking about that. Could you provide more specific details so I can better assist you?",
      "That's an interesting question! For detailed information, you might want to check the relevant section in your portal or contact the appropriate department.",
      "I'm here to help! Could you rephrase your question or let me know which specific area you need assistance with?",
      "Thanks for your question. While I try to be helpful, for complex issues you might want to reach out to the relevant department directly.",
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 h-14 w-14 rounded-full bg-medium-blue hover:bg-blue-600 text-reddish-black shadow-lg z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <Card className="fixed bottom-4 right-4 w-80 h-96 bg-card border-border shadow-xl z-50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-medium-blue text-reddish-black">
        <CardTitle className="text-sm font-medium">AI Assistant</CardTitle>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(false)}
          className="h-6 w-6 text-reddish-black hover:bg-blue-600"
        >
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-0 flex flex-col h-80">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-2 ${message.isUser ? "justify-end" : "justify-start"}`}
              >
                {!message.isUser && (
                  <div className="rounded-full bg-medium-blue p-1">
                    <Bot className="h-3 w-3 text-reddish-black" />
                  </div>
                )}
                <div
                  className={`max-w-[70%] rounded-lg p-2 text-sm ${
                    message.isUser ? "chat-bubble-user" : "chat-bubble-bot"
                  }`}
                >
                  {message.content}
                </div>
                {message.isUser && (
                  <div className="rounded-full bg-light-greenish-yellow p-1">
                    <User className="h-3 w-3 text-reddish-black" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex items-start gap-2">
                <div className="rounded-full bg-medium-blue p-1">
                  <Bot className="h-3 w-3 text-reddish-black" />
                </div>
                <div className="chat-bubble-bot">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-light-greenish-yellow rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-light-greenish-yellow rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-light-greenish-yellow rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything..."
              className="flex-1 bg-muted border-border text-light-greenish-yellow"
              disabled={isTyping}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              size="icon"
              className="bg-medium-blue hover:bg-blue-600 text-reddish-black"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
