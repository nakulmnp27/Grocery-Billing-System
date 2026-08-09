import {
  useEffect,
} from 'react';

type Props = {
  hasUnsavedChanges: boolean;
};

function useUnsavedChanges({
  hasUnsavedChanges,
}: Props) {
  useEffect(() => {
    const handleBeforeUnload = (
      event: BeforeUnloadEvent,
    ) => {
      if (!hasUnsavedChanges) {
        return;
      }

      event.preventDefault();

      event.returnValue = '';
    };

    window.addEventListener(
      'beforeunload',
      handleBeforeUnload,
    );

    return () => {
      window.removeEventListener(
        'beforeunload',
        handleBeforeUnload,
      );
    };
  }, [hasUnsavedChanges]);
}

export default useUnsavedChanges;