import './customerInvoice.css';

type Props = {
  children: React.ReactNode;
};

function A4Page({
  children,
}: Props) {
  return (
    <div className="a4-page">
      {children}
    </div>
  );
}

export default A4Page;