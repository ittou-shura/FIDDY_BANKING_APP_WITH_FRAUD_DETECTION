import { X, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const dummyMessages = [
  { id: 1, sender: "Support Team", time: "2 min ago", preview: "Your payment has been processed successfully." },
  { id: 2, sender: "John Doe", time: "15 min ago", preview: "Thanks for the transfer!" },
  { id: 3, sender: "Bank Alert", time: "1 hour ago", preview: "Your credit card bill is due in 3 days." },
];

export function ChatPopup({ onClose }) {
  return (
    <Card className="fixed bottom-24 right-6 w-96 h-[500px] glass-card glow-shadow z-50 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold text-lg">Messages</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <ScrollArea className="h-[360px] p-4">
        <div className="space-y-3">
          {dummyMessages.map((msg) => (
            <div
              key={msg.id}
              className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm">{msg.sender}</span>
                <span className="text-xs text-muted-foreground">{msg.time}</span>
              </div>
              <p className="text-sm text-muted-foreground">{msg.preview}</p>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input placeholder="Type a message..." className="flex-1" />
          <Button size="icon" className="gradient-primary">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
