import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);
    const positionRef = useRef({ x: 0, y: 0 });
    const followerPositionRef = useRef({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Only show custom cursor on desktop
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        if (isMobile) return;

        setIsVisible(true);

        const updateCursor = (e) => {
            positionRef.current = { x: e.clientX, y: e.clientY };
            if (cursorRef.current) {
                cursorRef.current.style.left = `${e.clientX}px`;
                cursorRef.current.style.top = `${e.clientY}px`;
            }
        };

        let animationFrameId;

        const render = () => {
            followerPositionRef.current.x += (positionRef.current.x - followerPositionRef.current.x) * 0.1;
            followerPositionRef.current.y += (positionRef.current.y - followerPositionRef.current.y) * 0.1;
            
            if (followerRef.current) {
                followerRef.current.style.left = `${followerPositionRef.current.x}px`;
                followerRef.current.style.top = `${followerPositionRef.current.y}px`;
            }
            animationFrameId = requestAnimationFrame(render);
        };

        window.addEventListener('mousemove', updateCursor);
        animationFrameId = requestAnimationFrame(render);

        return () => {
            window.removeEventListener('mousemove', updateCursor);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <>
            <div className="custom-cursor" ref={cursorRef} />
            <div className="custom-cursor-follower" ref={followerRef} />
        </>
    );
};

export default CustomCursor;
