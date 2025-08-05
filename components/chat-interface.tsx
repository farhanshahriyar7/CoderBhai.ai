"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bot, CheckCircle, Copy, MoreHorizontal, RefreshCw, Send, ThumbsDown, ThumbsUp, User } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "./theme-toggle"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface CodeBlock {
  language: string
  code: string
}

const quickPrompts = [
  "How do I implement a binary search algorithm in Python?",
  "Create a React component for a todo list",
  "Write a SQL query to find duplicate records",
  "Explain async/await in JavaScript with examples",
  "How to optimize database queries?",
  "Best practices for API design",
]

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateMockResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 2000)
  }

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt)
  }

  const generateMockResponse = (query: string): string => {
    if (query.toLowerCase().includes("binary search")) {
      return `Here's a Python implementation of binary search:

\`\`\`python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1

# Example usage
numbers = [1, 3, 5, 7, 9, 11, 13, 15]
result = binary_search(numbers, 7)
print(f"Element found at index: {result}")
\`\`\`

**Key Points:**
- Time complexity: O(log n)
- Space complexity: O(1)
- Works only on sorted arrays
- Divides search space in half each iteration`
    }

    if (query.toLowerCase().includes("react") && query.toLowerCase().includes("todo")) {
      return `Here's a complete React todo list component:

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, { 
        id: Date.now(), 
        text: inputValue.trim(), 
        completed: false,
        createdAt: new Date().toISOString()
      }]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="todo-container max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Todo List</h2>
      
      <div className="input-section mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 border rounded"
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button 
            onClick={addTodo}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>
      </div>

      <div className="filter-buttons mb-4">
        {['all', 'active', 'completed'].map(filterType => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType)}
            className={\`px-3 py-1 mr-2 rounded \${
              filter === filterType ? 'bg-blue-500 text-white' : 'bg-gray-200'
            }\`}
          >
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
          </button>
        ))}
      </div>

      <ul className="todo-list space-y-2">
        {filteredTodos.map(todo => (
          <li 
            key={todo.id} 
            className={\`flex items-center gap-2 p-2 border rounded \${
              todo.completed ? 'bg-gray-100 opacity-75' : 'bg-white'
            }\`}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="w-4 h-4"
            />
            <span 
              className={\`flex-1 \${
                todo.completed ? 'line-through text-gray-500' : ''
              }\`}
            >
              {todo.text}
            </span>
            <button 
              onClick={() => deleteTodo(todo.id)}
              className="px-2 py-1 text-red-500 hover:bg-red-100 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p className="text-gray-500 text-center mt-4">
          {filter === 'all' ? 'No todos yet!' : \`No \${filter} todos!\`}
        </p>
      )}
    </div>
  );
}

export default TodoList;
\`\`\`

**Features included:**
- ✅ Add/delete todos
- ✅ Mark as complete/incomplete  
- ✅ Filter by all/active/completed
- ✅ Local storage persistence
- ✅ Responsive design
- ✅ Keyboard shortcuts (Enter to add)`
    }

    return `I understand you're asking about: "${query}". Here's a comprehensive solution:

\`\`\`javascript
// Example solution for your query
function handleUserQuery(query) {
    // Process the user's request
    console.log("Processing:", query);
    
    // Implement the solution logic
    const solution = {
        approach: "Step-by-step implementation",
        complexity: "Optimized for performance",
        bestPractices: true
    };
    
    return solution;
}

// Usage example
const result = handleUserQuery("${query}");
console.log("Solution:", result);
\`\`\`

This approach provides an efficient solution to your problem. The implementation follows best practices and is optimized for performance. Let me know if you need any clarification or have additional questions!`
  }

  const copyToClipboard = async (code: string) => {
    await navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const extractCodeBlocks = (content: string): CodeBlock[] => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
    const blocks: CodeBlock[] = []
    let match

    while ((match = codeBlockRegex.exec(content)) !== null) {
      blocks.push({
        language: match[1] || "text",
        code: match[2].trim(),
      })
    }

    return blocks
  }

  const renderMessage = (message: Message) => {
    const codeBlocks = extractCodeBlocks(message.content)
    const textParts = message.content.split(/```[\s\S]*?```/)

    return (
      <div className={`flex gap-3 md:gap-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
        {message.role === "assistant" && (
          <Avatar className="w-7 h-7 md:w-8 md:h-8 mt-1 flex-shrink-0">
            <AvatarFallback className="bg-primary text-primary-foreground">
              <Bot className="w-3 h-3 md:w-4 md:h-4" />
            </AvatarFallback>
          </Avatar>
        )}

        <div className={`max-w-[90%] md:max-w-[85%] ${message.role === "user" ? "order-first" : ""}`}>
          <Card
            className={`${
              message.role === "user" ? "bg-primary text-primary-foreground ml-auto" : "bg-card border shadow-sm"
            }`}
          >
            <CardContent className="p-3 md:p-4">
              <div className="space-y-3">
                {textParts.map((text, index) => (
                  <div key={index}>
                    {text.trim() && (
                      <div className="prose prose-sm max-w-none">
                        {text.split("\n").map((line, lineIndex) => {
                          if (line.startsWith("**") && line.endsWith("**")) {
                            return (
                              <h4 key={lineIndex} className="font-semibold text-sm mt-3 mb-2">
                                {line.slice(2, -2)}
                              </h4>
                            )
                          }
                          if (line.startsWith("- ✅")) {
                            return (
                              <div key={lineIndex} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                                <span className="break-words">{line.slice(4)}</span>
                              </div>
                            )
                          }
                          return (
                            line && (
                              <p key={lineIndex} className="text-sm leading-relaxed break-words">
                                {line}
                              </p>
                            )
                          )
                        })}
                      </div>
                    )}
                    {codeBlocks[index] && (
                      <div className="relative mt-4">
                        <div className="flex items-center justify-between bg-slate-900 dark:bg-slate-800 px-3 md:px-4 py-2 rounded-t-lg">
                          <Badge variant="secondary" className="text-xs bg-slate-700 text-slate-200 border-0">
                            {codeBlocks[index].language}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-6 w-6 p-0 text-slate-300 hover:text-white hover:bg-slate-700"
                            onClick={() => copyToClipboard(codeBlocks[index].code)}
                          >
                            {copiedCode === codeBlocks[index].code ? (
                              <CheckCircle className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </Button>
                        </div>
                        <div className="bg-slate-900 dark:bg-slate-800 text-slate-100 p-3 md:p-4 rounded-b-lg overflow-x-auto">
                          <pre className="text-xs md:text-sm font-mono leading-relaxed">
                            <code className={`language-${codeBlocks[index].language}`}>{codeBlocks[index].code}</code>
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between mt-2 px-1">
            <p className="text-xs text-muted-foreground">{message.timestamp.toLocaleTimeString()}</p>
            {message.role === "assistant" && (
              <div className="flex items-center gap-1">
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                  <ThumbsUp className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                  <ThumbsDown className="w-3 h-3" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                      <MoreHorizontal className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <RefreshCw className="w-3 h-3 mr-2" />
                      Regenerate
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="w-3 h-3 mr-2" />
                      Copy message
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>
        </div>

        {message.role === "user" && (
          <Avatar className="w-7 h-7 md:w-8 md:h-8 mt-1 flex-shrink-0">
            <AvatarFallback className="bg-secondary">
              <User className="w-3 h-3 md:w-4 md:h-4" />
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-3 md:p-4">
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <h2 className="text-base md:text-lg font-semibold truncate">AI Coding Assistant</h2>
            <p className="text-xs md:text-sm text-muted-foreground truncate">
              Get instant help with coding questions and solutions
            </p>
          </div>
          <div className="flex items-center gap-2 ml-2">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <Badge
              variant="outline"
              className="bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800 text-xs"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full mr-1 md:mr-2 animate-pulse"></div>
              Online
            </Badge>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-3 md:p-6">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4 md:space-y-6 max-w-2xl px-4">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Bot className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-semibold">Welcome to CodeAgent</h3>
                <p className="text-muted-foreground text-sm md:text-lg">
                  Your AI-powered coding assistant. Ask any programming question and get detailed solutions with code
                  examples.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mt-6 md:mt-8">
                {quickPrompts.slice(0, 4).map((prompt, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-3 md:p-4 text-left justify-start bg-transparent text-xs md:text-sm"
                    onClick={() => handleQuickPrompt(prompt)}
                  >
                    <div className="leading-relaxed break-words">{prompt}</div>
                  </Button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1 md:gap-2 justify-center pt-4">
                <Badge variant="secondary" className="text-xs">
                  Python
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  JavaScript
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  React
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  TypeScript
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  SQL
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Java
                </Badge>
                <Badge variant="secondary" className="text-xs hidden md:inline-flex">
                  C++
                </Badge>
                <Badge variant="secondary" className="text-xs hidden md:inline-flex">
                  Go
                </Badge>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 md:space-y-6 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div key={message.id}>{renderMessage(message)}</div>
            ))}
            {isLoading && (
              <div className="flex gap-3 md:gap-4 justify-start max-w-4xl mx-auto">
                <Avatar className="w-7 h-7 md:w-8 md:h-8 mt-1 flex-shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="w-3 h-3 md:w-4 md:h-4" />
                  </AvatarFallback>
                </Avatar>
                <Card className="bg-card border shadow-sm max-w-[90%] md:max-w-[85%]">
                  <CardContent className="p-3 md:p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-primary rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-primary rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                      <span className="text-xs md:text-sm text-muted-foreground">Analyzing your question...</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Input */}
      <div className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-3 md:p-4">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask any coding question..."
              className="flex-1 min-h-[40px] md:min-h-[44px] text-sm md:text-base"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !input.trim()} size="default" className="px-3 md:px-4">
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-2 md:mt-3 gap-2 md:gap-0">
            <p className="text-xs text-muted-foreground">Press Enter to send • Shift + Enter for new line</p>
            <div className="flex gap-1 md:gap-2 overflow-x-auto">
              {quickPrompts.slice(4, 6).map((prompt, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className="text-xs h-6 whitespace-nowrap flex-shrink-0"
                  onClick={() => handleQuickPrompt(prompt)}
                >
                  {prompt.split(" ").slice(0, 3).join(" ")}...
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
