import React, { useState } from 'react';
import { Mail, MailOpen, Trash2, Clock, User } from 'lucide-react';
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function ContactMessages() {
  const messages = useQuery(api.contacts.getAll);
  const markAsRead = useMutation(api.contacts.markAsRead);
  const deleteMessage = useMutation(api.contacts.deleteMessage);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const handleMarkAsRead = async (messageId) => {
    try {
      await markAsRead({ messageId });
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const handleDelete = async (messageId) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await deleteMessage({ messageId });
        if (selectedMessage?._id === messageId) {
          setSelectedMessage(null);
        }
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  const handleSelectMessage = (message) => {
    setSelectedMessage(message);
    if (message.status === 'unread') {
      handleMarkAsRead(message._id);
    }
  };

  const unreadCount = messages?.filter(m => m.status === 'unread').length || 0;

  if (!messages) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Contact Messages</h1>
          <p className="text-gray-600 mt-2">
            {unreadCount > 0 && (
              <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                <Mail size={16} />
                {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
              </span>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <div className="lg:col-span-1 space-y-3">
            {messages.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center">
                <Mail className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600">No messages yet</p>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message._id}
                  onClick={() => handleSelectMessage(message)}
                  className={`bg-white rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                    selectedMessage?._id === message._id
                      ? 'ring-2 ring-orange-500'
                      : ''
                  } ${
                    message.status === 'unread'
                      ? 'border-l-4 border-orange-500'
                      : 'border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {message.status === 'unread' ? (
                        <Mail className="text-orange-500" size={18} />
                      ) : (
                        <MailOpen className="text-gray-400" size={18} />
                      )}
                      <h3 className={`font-semibold ${
                        message.status === 'unread' ? 'text-gray-900' : 'text-gray-600'
                      }`}>
                        {message.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{message.email}</p>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {message.message}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                    <Clock size={12} />
                    {new Date(message.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2">
            {selectedMessage ? (
              <div className="bg-white rounded-lg shadow-lg">
                <div className="border-b border-gray-200 p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                        <User className="text-orange-600" size={24} />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">
                          {selectedMessage.name}
                        </h2>
                        <a
                          href={`mailto:${selectedMessage.email}`}
                          className="text-orange-500 hover:text-orange-600 transition-colors"
                        >
                          {selectedMessage.email}
                        </a>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {new Date(selectedMessage.createdAt).toLocaleString()}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            selectedMessage.status === 'unread'
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {selectedMessage.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(selectedMessage._id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete message"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Message
                  </h3>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>

                <div className="border-t border-gray-200 p-6 bg-gray-50 rounded-b-lg">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: Your message to Imani Foundation`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    <Mail size={18} />
                    Reply to {selectedMessage.name}
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <MailOpen className="mx-auto text-gray-300 mb-4" size={64} />
                <p className="text-gray-500 text-lg">
                  Select a message to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}