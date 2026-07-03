import { useEffect, useState } from "react";
import { 
    checkHeading, 
    replaceHeadingStarts, 
    parseResponse 
} from "../helper";
import SyntaxHighlighter from "react-syntax-highlighter/dist/cjs/light";
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import ReactMarkdown from 'react-markdown';

const Answer = ({ ans, totalResult, index, type }) => {
    const [parsedContent, setParsedContent] = useState([]);
    const [isHeading, setIsHeading] = useState(false);
    const [headingText, setHeadingText] = useState('');

    useEffect(() => {
        if (type === 'q') {
            return;
        }

        if (checkHeading(ans)) {
            setIsHeading(true);
            setHeadingText(replaceHeadingStarts(ans));
            return;
        }

        const parsed = parseResponse(ans);
        setParsedContent(parsed);
    }, [ans, type]);

    const renderer = {
        code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
                <SyntaxHighlighter
                    {...props}
                    children={String(children).replace(/\n$/, '')}
                    language={match[1]}
                    style={dark}
                    PreTag="div"
                    className="rounded-lg text-sm my-2"
                />
            ) : (
                <code {...props} className={`${className || ''} bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-sm`}>
                    {children}
                </code>
            );
        },
    };

    if (type === 'q') {
        return <span className="text-sm md:text-base font-medium">{ans}</span>;
    }

    if (isHeading) {
        return (
            <h2 className="text-xl md:text-2xl font-bold text-purple-600 dark:text-purple-400 mt-4 mb-2">
                {headingText}
            </h2>
        );
    }

    if (index === 0 && totalResult > 1 && checkHeading(ans)) {
        return (
            <h2 className="text-xl md:text-2xl font-bold text-purple-600 dark:text-purple-400 mt-4 mb-2">
                {replaceHeadingStarts(ans)}
            </h2>
        );
    }

    if (parsedContent.length > 0) {
        return (
            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none">
                {parsedContent.map((item, idx) => {
                    if (item.type === 'heading') {
                        return (
                            <h2 key={idx} className="text-xl md:text-2xl font-bold text-purple-600 dark:text-purple-400 mt-4 mb-2">
                                {item.text}
                            </h2>
                        );
                    } else if (item.type === 'subheading') {
                        const Tag = item.level === 3 ? 'h3' : 'h2';
                        return (
                            <Tag key={idx} className={`${item.level === 3 ? 'text-lg' : 'text-xl'} font-semibold text-purple-500 dark:text-purple-400 mt-3 mb-1`}>
                                {item.text}
                            </Tag>
                        );
                    } else if (item.type === 'list') {
                        return (
                            <ul key={idx} className="list-disc pl-5 my-2 space-y-1">
                                {item.items.map((listItem, liIdx) => (
                                    <li key={liIdx} className="text-gray-700 dark:text-gray-300">
                                        <ReactMarkdown components={renderer}>{listItem}</ReactMarkdown>
                                    </li>
                                ))}
                            </ul>
                        );
                    } else {
                        return (
                            <p key={idx} className="text-gray-700 dark:text-gray-300 my-1">
                                <ReactMarkdown components={renderer}>{item.text}</ReactMarkdown>
                            </p>
                        );
                    }
                })}
            </div>
        );
    }

    return (
        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none">
            <ReactMarkdown components={renderer}>
                {ans}
            </ReactMarkdown>
        </div>
    );
};

export default Answer;