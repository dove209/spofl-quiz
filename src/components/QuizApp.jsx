"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- 데이터 정의 ---
const quizData = [
  {
    id: 1,
    title: '당신은 어떤 환경에서 가장 몰입하나요?',
    options: ['잔잔한 카페', '푸른 자연 속', '집 내방 침대', '활기찬 도심'],
  },
  {
    id: 2,
    title: '선호하는 프로젝트 스타일은?',
    options: ['깔끔하고 미니멀', '화려하고 역동적', '데이터 중심', '사용자 경험 최우선'],
  },
  {
    id: 3,
    title: '마지막으로, 당신의 핵심 목표는?',
    options: ['빠른 결과 확인', '장기적 성장', '창의적 표현', '새로운 지식 습득'],
  },
];

// --- 애니메이션 설정 ---
const variants = {
  initial: (direction) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: (direction) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
    transition: { duration: 0.2 },
  }),
};

export default function QuizApp() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({}); // 타입 선언 제거
  const [direction, setDirection] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null); // 타입 선언 제거
  
  const totalSteps = quizData.length;

  const handleNext = () => {
    if (!selectedOption) return;
    setAnswers({ ...answers, [quizData[currentStep].id]: selectedOption });
    setDirection(1);
    setCurrentStep(currentStep + 1);
    setSelectedOption(null);
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
      setSelectedOption(null);
    }
  };

  const currentStepData = quizData[currentStep];

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '40px 20px', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', minHeight: '450px', display: 'flex', flexDirection: 'column' }}>
      
      {/* 🌟 트렌디한 Dynamic Pill 프로그레스바 */}
      {currentStep < totalSteps && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
          {quizData.map((_, index) => (
            <motion.div
              key={index}
              layout
              style={{
                height: '8px',
                borderRadius: '4px',
                backgroundColor: index === currentStep ? '#2563EB' : '#E5E7EB',
              }}
              animate={{
                width: index === currentStep ? '32px' : '8px',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          ))}
        </div>
      )}

      {/* 화면 전환 영역 */}
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ width: '100%', display: 'flex', flexDirection: 'column', flex: 1 }}
          >
            {currentStep < totalSteps ? (
              // --- 퀴즈 화면 ---
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', textAlign: 'center', marginBottom: '30px', color: '#111827' }}>
                  {currentStepData.title}
                </h2>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '40px' }}>
                  {currentStepData.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedOption(option)}
                      style={{
                        padding: '16px', borderRadius: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s',
                        border: selectedOption === option ? '2px solid #2563EB' : '2px solid #E5E7EB',
                        backgroundColor: selectedOption === option ? '#EFF6FF' : 'white',
                        color: selectedOption === option ? '#2563EB' : '#374151',
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: 'auto', justifyContent: 'center' }}>
                  {currentStep > 0 && (
                    <button onClick={handlePrevious} style={{ padding: '12px 24px', borderRadius: '12px', backgroundColor: '#E5E7EB', color: '#374151', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                      &larr; 이전
                    </button>
                  )}
                  <button 
                    onClick={handleNext} 
                    disabled={!selectedOption}
                    style={{ padding: '12px 24px', borderRadius: '12px', backgroundColor: '#2563EB', color: 'white', border: 'none', cursor: selectedOption ? 'pointer' : 'not-allowed', fontWeight: 'bold', opacity: selectedOption ? 1 : 0.5 }}
                  >
                    {currentStep === totalSteps - 1 ? '결과 보기' : '다음 &rarr;'}
                  </button>
                </div>
              </div>
            ) : (
              // --- 최종 결과 화면 ---
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
                  <div style={{ fontSize: '64px', marginBottom: '24px' }}>🎉</div>
                  <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '16px', color: '#111827' }}>분석 완료!</h1>
                  <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#4B5563', marginBottom: '40px' }}>
                    수고하셨습니다. 선택하신 데이터는 상태(State)에 잘 저장되었습니다.
                  </p>
                  <button 
                    onClick={() => { setCurrentStep(0); setAnswers({}); }} 
                    style={{ padding: '12px 32px', borderRadius: '12px', backgroundColor: '#2563EB', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    다시 하기
                  </button>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}