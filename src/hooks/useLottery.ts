import { useState, useEffect, useCallback } from 'react';
import { LotteryEvent, LotteryCategory } from '../types/lottery';
import { lotteryCategories } from '../data/lotteryData';
import { calculateTimeRemaining, getLotteryStatus } from '../utils/helpers';

export const useLottery = () => {
  const [categories, setCategories] = useState<LotteryCategory[]>(lotteryCategories);
  const [currentTime, setCurrentTime] = useState(new Date());

  // อัปเดตเวลาทุกวินาที
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // คำนวณเวลาที่เหลือและอัปเดตสถานะ
  const updateLotteryStatus = useCallback(() => {
    setCategories(prevCategories => 
      prevCategories.map(category => ({
        ...category,
        events: category.events.map(event => {
          const status = getLotteryStatus(event.cutOffTime);
          const countdown = status === 'active' 
            ? calculateTimeRemaining(event.cutOffTime)
            : undefined;

          return {
            ...event,
            status,
            countdown
          };
        })
      }))
    );
  }, [currentTime]);

  // อัปเดตสถานะเมื่อเวลาผ่านไป
  useEffect(() => {
    updateLotteryStatus();
  }, [currentTime, updateLotteryStatus]);

  // ฟังก์ชันสำหรับการค้นหาหวย
  const searchLottery = useCallback((query: string) => {
    if (!query.trim()) return categories;

    const searchTerm = query.toLowerCase();
    return categories.map(category => ({
      ...category,
      events: category.events.filter(event =>
        event.title.toLowerCase().includes(searchTerm) ||
        event.country.toLowerCase().includes(searchTerm)
      )
    })).filter(category => category.events.length > 0);
  }, [categories]);

  // ฟังก์ชันสำหรับการกรองตามสถานะ
  const filterByStatus = useCallback((status: 'active' | 'closed' | 'past') => {
    return categories.map(category => ({
      ...category,
      events: category.events.filter(event => event.status === status)
    })).filter(category => category.events.length > 0);
  }, [categories]);

  // ฟังก์ชันสำหรับการกรองตามหมวดหมู่
  const filterByCategory = useCallback((categoryId: string) => {
    return categories.find(category => category.id === categoryId);
  }, [categories]);

  // ฟังก์ชันสำหรับการอัปเดตข้อมูลหวย
  const updateLotteryEvent = useCallback((eventId: string, updates: Partial<LotteryEvent>) => {
    setCategories(prevCategories =>
      prevCategories.map(category => ({
        ...category,
        events: category.events.map(event =>
          event.id === eventId ? { ...event, ...updates } : event
        )
      }))
    );
  }, []);

  return {
    categories,
    currentTime,
    searchLottery,
    filterByStatus,
    filterByCategory,
    updateLotteryEvent,
    updateLotteryStatus
  };
};
