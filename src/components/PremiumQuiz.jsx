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
  height: 540px;
`;

const Title = styled.h2`
  font-size: 28px;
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

const OptionButton = styled(motion.button)`
  padding: 20px;
  border-radius: 20px;
  font-size: 15px;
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
  
  /* 비활성화 상태(넘어가는 중)일 때 클릭 방지 처리 */
  pointer-events: ${({ disabled }) => (disabled ? 'none' : 'auto')};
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
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  
  background-color: ${({ $isActive }) => ($isActive ? 'white' : 'rgba(255, 255, 255, 0.9)')};
  color: ${({ $isActive }) => ($isActive ? '#764ba2' : 'rgba(102, 126, 234, 0.5)')};
  border: ${({ $isCurrent, $isCompleted }) => 
    $isCurrent || $isCompleted ? '3px solid #00f2fe' : '2px solid rgba(102, 126, 234, 0.15)'};
  box-shadow: ${({ $isCurrent }) => ($isCurrent ? '0 0 15px rgba(0, 242, 254, 0.5)' : 'none')};
`;

// --- 데이터 10개 ---
const quizData = [
  { id: 1, title: '당신의 완벽한 몰입 공간은?', options: ['☕ 잔잔한 카페', '🌲 푸른 자연 속', '🛏️ 내방 침대 위', '🏙️ 활기찬 도심'] },
  { id: 2, title: '선호하는 프로젝트 스타일은?', options: ['✨ 깔끔한 미니멀', '💥 화려한 역동적', '📊 데이터 중심', '👤 사용자 경험'] },
  { id: 3, title: '당신의 핵심 목표는 무엇인가요?', options: ['🚀 빠른 결과', '📈 장기적 성장', '💡 창의적 표현', '📚 새로운 지식'] },
  { id: 4, title: '스트레스를 푸는 나만의 방법은?', options: ['🏃‍♂️ 땀 흘리며 운동', '🎮 게임/영화 몰입', '🗣️ 친구들과 수다', '🧘‍♂️ 조용한 명상'] },
  { id: 5, title: '팀 프로젝트에서 내가 맡고 싶은 역할은?', options: ['👑 방향을 잡는 리더', '💡 아이디어 뱅크', '🛠️ 묵묵한 실무자', '🤝 분위기 메이커'] },
  { id: 6, title: '일하다 막혔을 때 나의 대처법은?', options: ['🔍 구글링 무한 반복', '🚶‍♂️ 잠깐 산책 다녀오기', '🙋‍♂️ 동료에게 질문하기', '☕ 커피 한 잔 리프레시'] },
  { id: 7, title: '새로운 기술을 배울 때 선호하는 방식은?', options: ['📖 공식 문서 정독', '▶️ 유튜브 튜토리얼 시청', '💻 일단 부딪혀보기', '🧑‍🏫 전문가에게 묻기'] },
  { id: 8, title: '나에게 가장 큰 동기부여가 되는 것은?', options: ['💰 두둑한 보상', '🏆 인정과 칭찬', '🌱 개인적인 성장', '❤️ 의미 있는 일'] },
  { id: 9, title: '주말에 선호하는 휴식 방식은?', options: ['🏕️ 밖으로 나가기', '🏠 집콕하며 뒹굴기', '🎨 취미 생활 즐기기', '🧑‍🤝‍🧑 사람들과 어울리기'] },
  { id: 10, title: '최종적으로 꿈꾸는 나의 모습은?', options: ['🌟 업계 최고 전문가', '🏖️ 자유로운 디지털 노마드', '🏢 안정적인 리더', '🚀 성공한 창업가'] },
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
  const [isTransitioning, setIsTransitioning] = useState(false); // 중복 클릭 방지용 상태
  
  const totalSteps = quizData.length;

  const handleOptionSelect = (option) => {
    if (isTransitioning) return; // 이미 넘어가는 중이면 무시
    
    setSelectedOption(option);
    setIsTransitioning(true);

    // 0.3초(300ms) 대기 후 다음 단계로 자동 전환 (시각적 피드백 제공)
    setTimeout(() => {
      setAnswers((prev) => ({ ...prev, [quizData[currentStep].id]: option }));
      
      if (currentStep < totalSteps - 1) {
        setCurrentStep((prev) => prev + 1);
        setSelectedOption(null);
      } else {
        setCurrentStep(totalSteps);
      }
      setIsTransitioning(false);
    }, 300);
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      // 이전으로 돌아갈 때 선택했던 답변 불러오기
      setSelectedOption(answers[quizData[currentStep - 1].id] || null);
    }
  };

  const currentStepData = quizData[currentStep];

  return (
    <MainContainer>
      <Card initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
        
        {/* 스텝 프로그레스바 */}
        {currentStep < totalSteps && (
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
        )}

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
                        onClick={() => handleOptionSelect(option)}
                        $isSelected={selectedOption === option}
                        disabled={isTransitioning}
                        whileHover={!isTransitioning ? { scale: 1.03, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' } : {}}
                        whileTap={!isTransitioning ? { scale: 0.98 } : {}}
                      >
                        {option}
                      </OptionButton>
                    ))}
                  </OptionsGrid>

                  <NavContainer>
                    {currentStep > 0 && (
                      <NavButton onClick={handlePrevious}>&larr; 이전</NavButton>
                    )}
                    {/* 다음 버튼이 삭제되었습니다 */}
                  </NavContainer>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }}>
                    <div style={{ fontSize: '80px', marginBottom: '30px', transform: 'rotate(10deg)' }}>🥳🎉</div>
                    <Title style={{ fontSize: '40px' }}>완벽 분석!</Title>
                    <p style={{ fontSize: '18px', lineHeight: '1.8', color: '#4B5563', marginBottom: '50px' }}>
                      수고하셨습니다! 총 10개의 질문을 통해 당신의 취향과 목표를 기반으로<br />
                      가장 잘 어울리는 스타일을 정리했습니다.
                    </p>
                    <NavButton $isNext onClick={() => { setCurrentStep(0); setAnswers({}); setSelectedOption(null); }} style={{ padding: '16px 48px' }}>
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