import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [followerPosition, setFollowerPosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Only show custom cursor on desktop
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        if (isMobile) return;

        setIsVisible(true);

        const updateCursor = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const updateFollower = () => {
            setFollowerPosition(prev => ({
                x: prev.x + (position.x - prev.x) * 0.1,
                y: prev.y + (position.y - prev.y) * 0.1
            }));
        };

        window.addEventListener('mousemove', updateCursor);
        const intervalId = setInterval(updateFollower, 16);

        return () => {
            window.removeEventListener('mousemove', updateCursor);
            clearInterval(intervalId);
        };
    }, [position]);

    if (!isVisible) return null;

    return (
        <>
            <div
                className="custom-cursor"
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                }}
            />
            <div
                className="custom-cursor-follower"
                style={{
                    left: `${followerPosition.x}px`,
                    top: `${followerPosition.y}px`,
                }}
            />
        </>
    );
};

export default CustomCursor;
