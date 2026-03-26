"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';

// --- Styled Components 정의 ---
const MainContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: "Poppins", -apple-system, sans-serif;
`;

// motion.div에 styled를 입힐 수 있습니다!
const Card = styled(motion.div)`
  max-width: 650px;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 32px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  padding: 50px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
`;

const Title = styled.h2`
  font-size: 30px;
  font-weight: 800;
  text-align: center;
  margin-bottom: 40px;
  background: linear-gradient(45deg, #764ba2, #667eea);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 50px;
`;

// transient prop ($isSelected)을 사용하여 DOM 요소에 커스텀 속성이 전달되는 것을 방지합니다.
const OptionButton = styled(motion.button)`
  padding: 20px;
  border-radius: 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: white;
  
  border: 2px solid ${({ $isSelected }) => ($isSelected ? '#667eea' : 'rgba(229, 231, 235, 0.5)')};
  color: ${({ $isSelected }) => ($isSelected ? '#764ba2' : '#1f2937')};
  box-shadow: ${({ $isSelected }) => ($isSelected ? '0 8px 20px rgba(102, 126, 234, 0.15)' : 'none')};
`;

const NavContainer = styled.div`
  display: flex;
  gap: 16px;
  margin-top: auto;
  justify-content: center;
`;

const NavButton = styled.button`
  padding: 16px 32px;
  border-radius: 16px;
  border: none;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  
  // props에 따른 스타일 변화
  background: ${({ $isNext }) => ($isNext ? '#667eea' : '#E5E7EB')};
  color: ${({ $isNext }) => ($isNext ? 'white' : '#4B5563')};
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
  box-shadow: ${({ $isNext }) => ($isNext ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none')};
`;

const ProgressContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 50px;
  position: relative;
  width: 100%;
`;

const StepIcon = styled(motion.div)`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 800;
  
  background-color: ${({ $isActive }) => ($isActive ? 'white' : 'rgba(255, 255, 255, 0.9)')};
  color: ${({ $isActive }) => ($isActive ? '#764ba2' : 'rgba(102, 126, 234, 0.5)')};
  border: ${({ $isCurrent, $isCompleted }) => 
    $isCurrent || $isCompleted ? '3px solid #00f2fe' : '2px solid rgba(102, 126, 234, 0.15)'};
  box-shadow: ${({ $isCurrent }) => ($isCurrent ? '0 0 15px rgba(0, 242, 254, 0.5)' : 'none')};
`;

// --- 데이터 및 애니메이션 설정 ---
const quizData = [
  { id: 1, title: '당신의 완벽한 몰입 공간은?', options: ['☕ 잔잔한 카페', '🌲 푸른 자연 속', '🛏️ 내방 침대 위', '🏙️ 활기찬 도심'] },
  { id: 2, title: '선호하는 프로젝트 스타일은?', options: ['✨ 깔끔한 미니멀', '💥 화려한 역동적', '📊 데이터 중심', '👤 사용자 경험'] },
  { id: 3, title: '당신의 핵심 목표는 무엇인가요?', options: ['🚀 빠른 결과', '📈 장기적 성장', '💡 창의적 표현', '📚 새로운 지식'] },
];

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
};

export default function PremiumQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);
  
  const totalSteps = quizData.length;

  const handleNext = () => {
    if (!selectedOption) return;
    setAnswers({ ...answers, [quizData[currentStep].id]: selectedOption });
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
    } else {
      setCurrentStep(totalSteps);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setSelectedOption(null);
    }
  };

  const currentStepData = quizData[currentStep];

  return (
    <MainContainer>
      <Card initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
        
        {/* 스텝 프로그레스바 */}
        <ProgressContainer>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '4px', backgroundColor: 'rgba(102, 126, 234, 0.15)', transform: 'translateY(-50%)', borderRadius: '2px', zIndex: 0 }} />
          <motion.div
            style={{ position: 'absolute', top: '50%', left: 0, height: '4px', background: 'linear-gradient(90deg, #667eea 0%, #00f2fe 100%)', transform: 'translateY(-50%)', borderRadius: '2px', zIndex: 1, transformOrigin: 'left' }}
            animate={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />
          {quizData.map((_, index) => {
            const isActive = index <= currentStep;
            const isCompleted = index < currentStep;
            const isCurrent = index === currentStep;

            return (
              <div key={index} style={{ display: 'flex', flex: 1, justifyContent: 'center', position: 'relative', zIndex: 2 }}>
                <StepIcon
                  $isActive={isActive}
                  $isCurrent={isCurrent}
                  $isCompleted={isCompleted}
                  animate={{ scale: isCurrent ? 1.15 : 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {isCompleted ? '✓' : index + 1}
                </StepIcon>
              </div>
            );
          })}
        </ProgressContainer>

        {/* 화면 전환 영역 */}
        <div style={{ position: 'relative', flex: 1 }}>
          <AnimatePresence mode="wait">
            <motion.div key={currentStep} {...pageTransition} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              {currentStep < totalSteps ? (
                <>
                  <Title>{currentStepData.title}</Title>
                  <OptionsGrid>
                    {currentStepData.options.map((option, index) => (
                      <OptionButton
                        key={index}
                        onClick={() => setSelectedOption(option)}
                        $isSelected={selectedOption === option}
                        whileHover={{ scale: 1.03, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {option}
                      </OptionButton>
                    ))}
                  </OptionsGrid>

                  <NavContainer>
                    {currentStep > 0 && (
                      <NavButton onClick={handlePrevious}>&larr; 이전</NavButton>
                    )}
                    <NavButton $isNext disabled={!selectedOption} onClick={handleNext}>
                      {currentStep === totalSteps - 1 ? '결과 보기' : '다음'}
                    </NavButton>
                  </NavContainer>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }}>
                    <div style={{ fontSize: '80px', marginBottom: '30px', transform: 'rotate(10deg)' }}>🥳🎉</div>
                    <Title style={{ fontSize: '40px' }}>완벽 분석!</Title>
                    <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#4B5563', marginBottom: '50px' }}>
                      수고하셨습니다! 당신의 취향과 목표를 기반으로<br />
                      가장 잘 어울리는 스타일을 정리했습니다.
                    </p>
                    <NavButton $isNext onClick={() => { setCurrentStep(0); setAnswers({}); }} style={{ padding: '16px 48px' }}>
                      다시 하기
                    </NavButton>
                  </motion.div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </Card>
    </MainContainer>
  );
}