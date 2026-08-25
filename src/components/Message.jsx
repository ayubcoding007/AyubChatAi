import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const Message = ({ message, isUser }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      flexDirection: isUser ? 'row-reverse' : 'row',
      marginBottom: '8px',
    }}>
      {/* Avatar */}
      <div style={{
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        color: '#ffffff',
        fontSize: '12px',
        fontWeight: 'bold',
        backgroundColor: isUser ? '#2563eb' : '#16a34a',
      }}>
        {isUser ? 'You' : 'AI'}
      </div>

      {/* Message Content */}
      <div style={{
        maxWidth: '85%',
        borderRadius: '8px',
        padding: '8px 12px',
        backgroundColor: isUser ? '#2563eb' : '#374151',
        color: isUser ? '#ffffff' : '#f3f4f6',
        fontSize: '14px',
        wordBreak: 'break-word',
        whiteSpace: 'pre-wrap',
      }}>
        {isUser ? (
          <p style={{ margin: 0 }}>{message}</p>
        ) : (
          <ReactMarkdown
            components={{
              code({ node, inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                return !inline && match ? (
                  <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {message}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
};

export default Message;