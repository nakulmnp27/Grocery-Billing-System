import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const downloadInvoicePdf = async (
  element: HTMLElement,
  invoiceNumber: string,
) => {
  const canvas = await html2canvas(
    element,
    {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    },
  );

  const imageData =
    canvas.toDataURL('image/png');

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth =
    pdf.internal.pageSize.getWidth();

  const pageHeight =
    pdf.internal.pageSize.getHeight();

  const imageRatio =
    canvas.width / canvas.height;

  let imageWidth = pageWidth;
  let imageHeight =
    imageWidth / imageRatio;

  if (imageHeight > pageHeight) {
    imageHeight = pageHeight;
    imageWidth =
      imageHeight * imageRatio;
  }

  const x =
    (pageWidth - imageWidth) / 2;

  const y =
    (pageHeight - imageHeight) / 2;

  pdf.addImage(
    imageData,
    'PNG',
    x,
    y,
    imageWidth,
    imageHeight,
  );

  pdf.setDrawColor(0, 0, 0);
  pdf.setLineWidth(0.3);

  pdf.rect(
    5,
    5,
    pageWidth - 10,
    pageHeight - 10,
  );

  pdf.save(
    `Invoice-${invoiceNumber}.pdf`,
  );
};