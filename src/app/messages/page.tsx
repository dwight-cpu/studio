import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { conversations, currentUser } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Send, Search, ArrowLeft } from "lucide-react";
import Link from "next/link";

const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts.map(n => n[0]).join('');
    }
    return parts[0].substring(0, 2).toUpperCase();
};

export default function MessagesPage() {
  const selectedConversation = conversations[0];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center gap-4 mb-8">
         <Link href="/" className="md:hidden">
           <Button variant="ghost" size="icon">
              <ArrowLeft />
           </Button>
         </Link>
         <h1 className="text-3xl font-bold tracking-tight">AI Chat</h1>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr] gap-4 border rounded-lg bg-card overflow-hidden">
        
        {/* Conversations List */}
        <div className="flex flex-col border-r">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-9" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            {conversations.map((convo, index) => (
              <button key={convo.id} className={cn(
                "w-full text-left p-4 flex items-center gap-4 hover:bg-accent transition-colors",
                index === 0 ? "bg-accent" : ""
              )}>
                <Avatar>
                  <AvatarImage src={convo.participant.avatarUrl} alt={convo.participant.name} />
                  <AvatarFallback>{getInitials(convo.participant.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 truncate">
                  <p className="font-semibold">{convo.participant.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{convo.messages[convo.messages.length - 1].text}</p>
                </div>
              </button>
            ))}
          </ScrollArea>
        </div>

        {/* Chat Window */}
        <div className="hidden md:flex flex-col h-full">
          {selectedConversation ? (
            <>
              <div className="p-4 border-b flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={selectedConversation.participant.avatarUrl} alt={selectedConversation.participant.name} />
                  <AvatarFallback>{getInitials(selectedConversation.participant.name)}</AvatarFallback>
                </Avatar>
                <h2 className="font-semibold text-lg">{selectedConversation.participant.name}</h2>
              </div>
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {selectedConversation.messages.map(message => (
                    <div key={message.id} className={cn(
                      "flex items-end gap-2 max-w-md",
                      message.senderId === currentUser.id ? "ml-auto flex-row-reverse" : "mr-auto"
                    )}>
                      <div className={cn(
                        "rounded-lg px-4 py-2",
                        message.senderId === currentUser.id ? "bg-primary text-primary-foreground" : "bg-secondary"
                      )}>
                        <p>{message.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 border-t mt-auto">
                <div className="relative">
                  <Input placeholder="Type a message..." className="pr-12" />
                  <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <p>Select a conversation to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
