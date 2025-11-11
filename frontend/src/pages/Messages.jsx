import { useState } from "react";
import { Send, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

const conversations = [
  { id: 1, name: "Support Team", lastMessage: "How can we help you today?", timestamp: "2 min ago", unread: 2, avatar: "S" },
  { id: 2, name: "John Doe", lastMessage: "Thanks for the transfer!", timestamp: "15 min ago", unread: 0, avatar: "J" },
  { id: 3, name: "Bank Alert", lastMessage: "Your credit card bill is due", timestamp: "1 hour ago", unread: 1, avatar: "B" },
  { id: 4, name: "Sarah Wilson", lastMessage: "Meeting at 3 PM?", timestamp: "2 hours ago", unread: 0, avatar: "W" },
];

const dummyMessages = [
  { id: 1, text: "Hi! How can I help you today?", incoming: true, time: "10:30 AM" },
  { id: 2, text: "I need help with my recent transaction", incoming: false, time: "10:32 AM" },
  { id: 3, text: "Of course! Can you provide the transaction ID?", incoming: true, time: "10:33 AM" },
  { id: 4, text: "Yes, it's TXN-2024-001234", incoming: false, time: "10:35 AM" },
];

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [messageText, setMessageText] = useState("");

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Messages</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-180px)]">
        {/* Conversations List */}
        <Card className="glass-card lg:col-span-1">
          <CardContent className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-10" />
            </div>

            <ScrollArea className="h-[calc(100vh-280px)]">
              <div className="space-y-2">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedConversation.id === conversation.id
                        ? "bg-primary/20 border border-primary"
                        : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary flex-shrink-0">
                        {conversation.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium truncate">{conversation.name}</p>
                          {conversation.unread > 0 && (
                            <Badge className="bg-primary text-primary-foreground h-5 px-2">
                              {conversation.unread}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.lastMessage}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {conversation.timestamp}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Conversation Panel */}
        <Card className="glass-card lg:col-span-2">
          <CardContent className="p-0 h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {selectedConversation.avatar}
                </div>
                <div>
                  <p className="font-semibold">{selectedConversation.name}</p>
                  <p className="text-sm text-muted-foreground">Active now</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {dummyMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.incoming ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                        message.incoming
                          ? "bg-secondary"
                          : "gradient-primary text-white"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.incoming ? "text-muted-foreground" : "text-white/70"
                        }`}
                      >
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && messageText.trim()) {
                      setMessageText("");
                    }
                  }}
                  className="flex-1"
                />
                <Button className="gradient-primary hover-glow">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
