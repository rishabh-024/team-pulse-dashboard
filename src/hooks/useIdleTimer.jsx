import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { resetOfflineStatus } from '../redux/slices/membersSlice';

const useIdleTimer = (timeout = 600000) => {
  const dispatch = useDispatch();

  useEffect(() => {
    let timer;

    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        dispatch(resetOfflineStatus({ memberId: 1 }));
      }, timeout);
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('click', resetTimer);

    resetTimer();

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      window.removeEventListener('click', resetTimer);
    };
  }, [dispatch, timeout]);
};

export default useIdleTimer;