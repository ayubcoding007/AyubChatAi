import Answer from './Answers';

const QuestionAnswer = ({ item, index }) => {
    // SVG Icons (inline)
    const UserIcon = () => (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
    );

    const BotIcon = () => (
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 2a2 2 0 012 2v.5a2 2 0 01-2 2 2 2 0 01-2-2V4a2 2 0 012-2zm-6 8a2 2 0 012-2h8a2 2 0 012 2v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5zm10 0a2 2 0 00-2-2H6a2 2 0 00-2 2v5a2 2 0 002 2h8a2 2 0 002-2v-5z" clipRule="evenodd" />
        </svg>
    );

    return (
        <div className={`flex items-start gap-3 ${item.type === 'q' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
            
            {/* Avatar */}
            {item.type === 'q' ? (
                <div className="order-2 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 
                              flex items-center justify-center flex-shrink-0">
                    <UserIcon />
                </div>
            ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 
                              flex items-center justify-center flex-shrink-0">
                    <BotIcon />
                </div>
            )}

            {/* Message Content */}
            <div className={`max-w-[85%] ${item.type === 'q' ? 'order-1' : ''}`}>
                {item.type === 'q' ? (
                    <div className="px-4 py-3 rounded-2xl rounded-tr-none 
                                  bg-gradient-to-r from-blue-500 to-cyan-500 text-white
                                  shadow-md">
                        <Answer ans={item.text} totalResult={1} index={index} type={item.type} />
                    </div>
                ) : (
                    <div className="px-4 py-3 rounded-2xl rounded-tl-none 
                                  bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200
                                  shadow-md border border-gray-200 dark:border-gray-700">
                        {Array.isArray(item.text) ? (
                            // If text is already split into array
                            item.text.map((ansItem, ansIndex) => {
                                // Check if this item is a heading
                                const isHeading = /^\*\*.*\*\*$/.test(ansItem.trim());
                                if (isHeading && ansIndex === 0) {
                                    return (
                                        <div key={ansIndex} className="mb-2 last:mb-0">
                                            <Answer 
                                                ans={ansItem} 
                                                totalResult={item.text.length} 
                                                type={item.type} 
                                                index={ansIndex} 
                                            />
                                        </div>
                                    );
                                }
                                return (
                                    <div key={ansIndex} className="mb-2 last:mb-0">
                                        <Answer 
                                            ans={ansItem} 
                                            totalResult={item.text.length} 
                                            type={item.type} 
                                            index={ansIndex} 
                                        />
                                    </div>
                                );
                            })
                        ) : (
                            // Single text
                            <Answer ans={item.text} totalResult={1} type={item.type} index={index} />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuestionAnswer;