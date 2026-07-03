export function checkHeading(str) {
    return /^\*\*.*\*\*$/.test(str.trim());
}

export function replaceHeadingStarts(str) {
    return str.trim().replace(/^\*\*|\*\*$/g, '');
}

export function checkListItem(str) {
    return /^\*\s/.test(str.trim());
}

export function removeListItemMarker(str) {
    return str.trim().replace(/^\*\s/, '');
}

export function checkSubHeading(str) {
    return /^(#{2,3})\s/.test(str.trim());
}

export function removeSubHeadingMarker(str) {
    return str.trim().replace(/^(#{2,3})\s/, '');
}

export function parseResponse(text) {
    if (!text) return [];
    
    const lines = text.split('\n').filter(line => line.trim());
    const result = [];
    let currentList = [];
    let isInList = false;
    
    for (let line of lines) {
        const trimmed = line.trim();
        
        if (checkHeading(trimmed)) {
            if (isInList && currentList.length > 0) {
                result.push({ type: 'list', items: [...currentList] });
                currentList = [];
                isInList = false;
            }
            result.push({ 
                type: 'heading', 
                text: replaceHeadingStarts(trimmed) 
            });
        }
        else if (checkSubHeading(trimmed)) {
            if (isInList && currentList.length > 0) {
                result.push({ type: 'list', items: [...currentList] });
                currentList = [];
                isInList = false;
            }
            result.push({ 
                type: 'subheading', 
                text: removeSubHeadingMarker(trimmed),
                level: trimmed.startsWith('###') ? 3 : 2
            });
        }
        else if (checkListItem(trimmed)) {
            isInList = true;
            currentList.push(removeListItemMarker(trimmed));
        }
        else {
            if (isInList && currentList.length > 0) {
                result.push({ type: 'list', items: [...currentList] });
                currentList = [];
                isInList = false;
            }
            result.push({ 
                type: 'text', 
                text: trimmed 
            });
        }
    }
    
    if (isInList && currentList.length > 0) {
        result.push({ type: 'list', items: [...currentList] });
    }
    
    return result;
}