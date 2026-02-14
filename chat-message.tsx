import { User, Sparkles, Plus } from 'lucide-react';
import { Message as MessageType, MenuItem } from '../App';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface ChatMessageProps {
  message: MessageType;
  onAddToOrder: (item: MenuItem, quantity: number) => void;
  onSuggestedAction: (action: string) => void;
}

export function ChatMessage({ message, onAddToOrder, onSuggestedAction }: ChatMessageProps) {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex items-start gap-3 ${isBot ? '' : 'flex-row-reverse'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 ${isBot ? 'bg-gradient-to-br from-orange-500 to-red-600' : 'bg-gray-700'} p-2 rounded-full`}>
        {isBot ? (
          <Sparkles className="w-4 h-4 text-white" />
        ) : (
          <User className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-2xl ${isBot ? '' : 'flex flex-col items-end'}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isBot
              ? 'bg-white rounded-tl-sm shadow-sm border border-gray-100'
              : 'bg-gradient-to-br from-orange-500 to-red-600 text-white rounded-tr-sm'
          }`}
        >
          <p className="whitespace-pre-wrap">{message.text}</p>
        </div>

        {/* Menu Items */}
        {message.menuItems && message.menuItems.length > 0 && (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
            {message.menuItems.map((item) => (
              <Card key={item.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  </div>
                  <span className="text-orange-600 font-bold ml-2">${item.price.toFixed(2)}</span>
                </div>
                <Button
                  onClick={() => onAddToOrder(item, 1)}
                  size="sm"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add to Order
                </Button>
              </Card>
            ))}
          </div>
        )}

        {/* Suggested Actions */}
        {message.suggestedActions && message.suggestedActions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.suggestedActions.map((action, index) => (
              <button
                key={index}
                onClick={() => onSuggestedAction(action)}
                className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors border border-gray-200"
              >
                {action}
              </button>
            ))}
          </div>
        )}

        <span className="text-xs text-gray-400 mt-1">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}
