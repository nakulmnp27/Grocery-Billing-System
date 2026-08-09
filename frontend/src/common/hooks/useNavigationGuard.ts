import {
  useCallback,
  useState,
} from 'react';

function useNavigationGuard() {
  const [
    dialogOpen,
    setDialogOpen,
  ] = useState(false);

  const [
    nextLocation,
    setNextLocation,
  ] = useState<any>(null);

  const openDialog =
    useCallback(
      (location: any) => {
        setNextLocation(location);

        setDialogOpen(true);
      },
      [],
    );

  const closeDialog =
    useCallback(() => {
      setDialogOpen(false);

      setNextLocation(null);
    }, []);

  return {
    dialogOpen,

    nextLocation,

    openDialog,

    closeDialog,
  };
}

export default useNavigationGuard;