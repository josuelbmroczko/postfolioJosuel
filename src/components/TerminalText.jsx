import { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

const Wrapper = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ $fontSize }) => $fontSize || '1rem'};
  font-weight: 600;
`;

const Cursor = styled.span`
  display: inline-block;
  width: 2px;
  height: 1.1em;
  background: ${({ theme }) => theme.colors.primary};
  margin-left: 4px;
  vertical-align: text-bottom;
  animation: ${blink} 0.8s step-end infinite;
`;

const TerminalText = ({ text, speed = 60, fontSize }) => {
    const [displayed, setDisplayed] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        setDisplayed('');
        setDone(false);
        let i = 0;
        const id = setInterval(() => {
            i++;
            setDisplayed(text.slice(0, i));
            if (i >= text.length) {
                clearInterval(id);
                setDone(true);
            }
        }, speed);
        return () => clearInterval(id);
    }, [text, speed]);

    return (
        <Wrapper $fontSize={fontSize}>
            {displayed}
            {!done && <Cursor />}
        </Wrapper>
    );
};

export default TerminalText;
