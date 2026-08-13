import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

type InvoiceSelectors = {
  page: string;
  header: string;
  customer: string;
  table: string;
  bottom: string;
  footer: string;
};

type PdfPage = {
  rows: HTMLTableRowElement[];
  showHeader: boolean;
  showBottom: boolean;
  showFooter: boolean;
};

type LayoutMeasurements = {
  pageContentHeight: number;
  headerHeight: number;
  customerHeight: number;
  theadHeight: number;
  bottomHeight: number;
  footerHeight: number;
};

type PagePlan = {
  startIndex: number;
  endIndex: number;
  showHeader: boolean;
  showBottom: boolean;
  showFooter: boolean;
};

const getSelectors = (
  element: HTMLElement,
): InvoiceSelectors => {
  const isInternal =
    Boolean(
      element.querySelector(
        '.internal-invoice-page',
      ),
    );

  if (isInternal) {
    return {
      page: '.internal-invoice-page',
      header:
        '.internal-invoice-header',
      customer:
        '.internal-customer-section',
      table:
        '.internal-items-table',
      bottom:
        '.internal-bottom-section',
      footer:
        '.internal-footer',
    };
  }

  return {
    page: '.invoice-page',
    header: '.invoice-header',
    customer: '.customer-section',
    table: '.invoice-table',
    bottom: '.summary-section',
    footer: '.footer-section',
  };
};

const isTableHeaderRow = (
  row: HTMLTableRowElement,
) => {
  const text =
    row.textContent
      ?.replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();

  if (!text) {
    return false;
  }

  const headerWords = [
    's.no',
    'product',
    'product name',
    'h.s.n',
    'hsn',
    'qty',
    'unit',
    'rate',
    'gst%',
    'gst %',
    'gst tax',
    'amount',
  ];

  const matchedCount =
    headerWords.filter(
      (word) =>
        text.includes(word),
    ).length;

  return matchedCount >= 6;
};

const getInvoiceRows = (
  table: HTMLTableElement,
) => {
  const rows =
    Array.from(
      table.querySelectorAll(
        'tbody tr',
      ),
    ) as HTMLTableRowElement[];

  return rows.filter(
    (row) =>
      !isTableHeaderRow(row),
  );
};

const SIGNING_SPACE_ATTR =
  'data-signing-space';

const createPage = (
  sourcePage: HTMLElement,
  selectors: InvoiceSelectors,
  rows: HTMLTableRowElement[],
  showHeader: boolean,
  showBottom: boolean,
  showFooter: boolean,
) => {
  const page =
    sourcePage.cloneNode(
      true,
    ) as HTMLElement;

  const table =
    page.querySelector(
      selectors.table,
    ) as HTMLTableElement | null;

  if (table) {
    const thead =
      table.querySelector(
        'thead',
      );

    if (thead) {
      const headerRows =
        Array.from(
          thead.querySelectorAll(
            'tr',
          ),
        );

      headerRows
        .slice(1)
        .forEach((row) => {
          row.remove();
        });
    }

    const tbody =
      table.querySelector(
        'tbody',
      );

    if (tbody) {
      tbody.innerHTML = '';

      rows.forEach((row) => {
        tbody.appendChild(
          row.cloneNode(true),
        );
      });
    }
  }

  if (!showHeader) {
    const header =
      page.querySelector(
        selectors.header,
      );

    const customer =
      page.querySelector(
        selectors.customer,
      );

    header?.remove();
    customer?.remove();
  }

  if (!showBottom) {
    const bottom =
      page.querySelector(
        selectors.bottom,
      );

    bottom?.remove();
  }

  if (!showFooter) {
    const footer =
      page.querySelector(
        selectors.footer,
      );

    footer?.remove();
  }

  if (showFooter) {
    const footer =
      page.querySelector(
        selectors.footer,
      ) as HTMLElement | null;

    if (footer) {
      const signingSpace =
        document.createElement(
          'div',
        );

      // Fixed minimum so the capacity math (measureLayout) always sees
      // a stable, predictable height for this element. On the actual
      // final page (which has genuine leftover room, unlike the
      // all-rows measurement page), the auto margin below stretches
      // it further, pushing the footer down to the true page bottom.
      signingSpace.style.minHeight =
        '25mm';

      signingSpace.style.marginTop =
        'auto';

      signingSpace.style.flexShrink =
        '0';

      signingSpace.setAttribute(
        SIGNING_SPACE_ATTR,
        'true',
      );

      footer.parentNode?.insertBefore(
        signingSpace,
        footer,
      );
    }
  }

  page.style.position =
    'absolute';

  page.style.left =
    '-10000px';

  page.style.top = '0';

  page.style.margin = '0';

  page.style.width = '210mm';

  page.style.height = '297mm';

  page.style.minHeight =
    '297mm';

  page.style.boxSizing =
    'border-box';

  page.style.overflow =
    'hidden';

  return page;
};

// ---- Measurement: render once, read real pixel heights ----

const heightOf = (
  el: Element | null,
) => {
  if (!el) {
    return 0;
  }

  return (
    el as HTMLElement
  ).getBoundingClientRect()
    .height;
};

const measureLayout = (
  sourcePage: HTMLElement,
  selectors: InvoiceSelectors,
  rows: HTMLTableRowElement[],
): {
  layout: LayoutMeasurements;
  rowHeights: number[];
} => {
  // Build one full page with every row, header, gst-splitup section
  // and footer/signing-space all visible, so we can measure exactly
  // how tall each fixed section and each row really renders.
  const page =
    createPage(
      sourcePage,
      selectors,
      rows,
      true,
      true,
      true,
    );

  document.body.appendChild(
    page,
  );

  const pageContentHeight =
    page.clientHeight;

  const header =
    page.querySelector(
      selectors.header,
    );

  const customer =
    page.querySelector(
      selectors.customer,
    );

  const bottom =
    page.querySelector(
      selectors.bottom,
    );

  const footer =
    page.querySelector(
      selectors.footer,
    );

  const signingSpace =
    page.querySelector(
      `[${SIGNING_SPACE_ATTR}]`,
    );

  const table =
    page.querySelector(
      selectors.table,
    ) as HTMLTableElement | null;

  const thead =
    table?.querySelector(
      'thead',
    ) ?? null;

  const tbody =
    table?.querySelector(
      'tbody',
    ) ?? null;

  const headerHeight =
    heightOf(header);

  const customerHeight =
    heightOf(customer);

  const theadHeight =
    heightOf(thead);

  const bottomHeight =
    heightOf(bottom);

  const footerHeight =
    heightOf(footer) +
    heightOf(signingSpace);

  const rowHeights: number[] =
    [];

  if (tbody) {
    Array.from(
      tbody.querySelectorAll(
        'tr',
      ),
    ).forEach((row) => {
      rowHeights.push(
        heightOf(row),
      );
    });
  }

  page.remove();

  return {
    layout: {
      pageContentHeight,
      headerHeight,
      customerHeight,
      theadHeight,
      bottomHeight,
      footerHeight,
    },
    rowHeights,
  };
};

// Safety margin subtracted from every "available height" estimate.
// This is deliberately generous (~8mm worth of px at 96dpi) because the
// math here is only used to get a good *starting guess* — actual
// correctness is enforced afterwards by a real DOM fit check
// (see finalizePages). The margin just keeps that verification pass
// from having to do much work.
const SAFETY_MARGIN_PX = 30;

const countRowsThatFit = (
  rowHeights: number[],
  startIndex: number,
  availableHeight: number,
) => {
  let used = 0;
  let count = 0;

  for (
    let index = startIndex;
    index < rowHeights.length;
    index++
  ) {
    const next =
      used +
      rowHeights[index];

    if (
      next > availableHeight
    ) {
      break;
    }

    used = next;
    count++;
  }

  return count;
};

// Ground-truth check: actually render the page and see if its content
// overflows the fixed page box. This is what finalizePages() uses to
// verify (and correct) the math-based guess from planPages().
const fitsPage = (
  page: HTMLElement,
) => {
  document.body.appendChild(
    page,
  );

  const pageHeight =
    page.clientHeight;

  const contentHeight =
    page.scrollHeight;

  page.remove();

  return (
    contentHeight <=
    pageHeight + 1
  );
};

// Takes the math-based page plan and turns it into real pages, verifying
// each one against the actual DOM. If a page overflows, the last row(s)
// are bumped forward to the next page and both are re-checked — this
// cascades all the way to the end if needed. If rows get bumped off of
// what was going to be the final (footer-bearing) page, the footer /
// gst-splitup / signing area move forward with them onto a fresh trailing
// page, so they can never end up silently clipped off the bottom.
const finalizePages = (
  sourcePage: HTMLElement,
  selectors: InvoiceSelectors,
  rows: HTMLTableRowElement[],
  plan: PagePlan[],
): PdfPage[] => {
  const finalPages: PdfPage[] =
    [];

  let pending: HTMLTableRowElement[] =
    [];

  for (
    let i = 0;
    i < plan.length;
    i++
  ) {
    const p = plan[i];

    let pageRows = [
      ...pending,
      ...rows.slice(
        p.startIndex,
        p.endIndex,
      ),
    ];

    pending = [];

    let page =
      createPage(
        sourcePage,
        selectors,
        pageRows,
        p.showHeader,
        p.showBottom,
        p.showFooter,
      );

    let fits =
      fitsPage(page);

    while (
      !fits &&
      pageRows.length > 1
    ) {
      const overflowRow =
        pageRows.pop() as HTMLTableRowElement;

      pending.unshift(
        overflowRow,
      );

      page = createPage(
        sourcePage,
        selectors,
        pageRows,
        p.showHeader,
        p.showBottom,
        p.showFooter,
      );

      fits =
        fitsPage(page);
    }

    finalPages.push({
      rows: pageRows,
      showHeader:
        p.showHeader,
      showBottom:
        p.showBottom,
      showFooter:
        p.showFooter,
    });
  }

  // Rows bumped off the end need a trailing page of their own — and
  // since that's now the true last page, the gst-splitup/signing/footer
  // move onto it, not wherever they were originally planned.
  while (pending.length > 0) {
    const previousLast =
      finalPages[
        finalPages.length - 1
      ];

    if (
      previousLast &&
      previousLast.showFooter
    ) {
      previousLast.showFooter = false;
      previousLast.showBottom = false;
    }

    let pageRows = pending;
    pending = [];

    let page =
      createPage(
        sourcePage,
        selectors,
        pageRows,
        false,
        true,
        true,
      );

    let fits =
      fitsPage(page);

    while (
      !fits &&
      pageRows.length > 1
    ) {
      const overflowRow =
        pageRows.pop() as HTMLTableRowElement;

      pending.unshift(
        overflowRow,
      );

      page = createPage(
        sourcePage,
        selectors,
        pageRows,
        false,
        true,
        true,
      );

      fits =
        fitsPage(page);
    }

    finalPages.push({
      rows: pageRows,
      showHeader: false,
      showBottom: true,
      showFooter: true,
    });
  }

  return finalPages;
};

const sumHeights = (
  rowHeights: number[],
  startIndex: number,
) => {
  let total = 0;

  for (
    let index = startIndex;
    index < rowHeights.length;
    index++
  ) {
    total +=
      rowHeights[index];
  }

  return total;
};

const planPages = (
  rowHeights: number[],
  layout: LayoutMeasurements,
): PagePlan[] => {
  const {
    pageContentHeight,
    headerHeight,
    customerHeight,
    theadHeight,
    bottomHeight,
    footerHeight,
  } = layout;

  const singlePageAvailable =
    pageContentHeight -
    headerHeight -
    customerHeight -
    theadHeight -
    bottomHeight -
    footerHeight -
    SAFETY_MARGIN_PX;

  const firstPageAvailable =
    pageContentHeight -
    headerHeight -
    customerHeight -
    theadHeight -
    SAFETY_MARGIN_PX;

  const middlePageAvailable =
    pageContentHeight -
    theadHeight -
    SAFETY_MARGIN_PX;

  const lastPageAvailable =
    pageContentHeight -
    theadHeight -
    bottomHeight -
    footerHeight -
    SAFETY_MARGIN_PX;

  const totalRowsHeight =
    sumHeights(rowHeights, 0);

  // Everything fits on one page.
  if (
    totalRowsHeight <=
    singlePageAvailable
  ) {
    return [
      {
        startIndex: 0,
        endIndex:
          rowHeights.length,
        showHeader: true,
        showBottom: true,
        showFooter: true,
      },
    ];
  }

  const pages: PagePlan[] =
    [];

  // Page 1: header + as many rows as fit (no footer/gst-splitup yet).
  const firstCount =
    Math.max(
      countRowsThatFit(
        rowHeights,
        0,
        firstPageAvailable,
      ),
      1,
    );

  pages.push({
    startIndex: 0,
    endIndex: firstCount,
    showHeader: true,
    showBottom: false,
    showFooter: false,
  });

  let cursor = firstCount;

  while (
    cursor < rowHeights.length
  ) {
    const remainingHeight =
      sumHeights(
        rowHeights,
        cursor,
      );

    if (
      remainingHeight <=
      lastPageAvailable
    ) {
      pages.push({
        startIndex: cursor,
        endIndex:
          rowHeights.length,
        showHeader: false,
        showBottom: true,
        showFooter: true,
      });

      cursor =
        rowHeights.length;

      break;
    }

    const count =
      Math.max(
        countRowsThatFit(
          rowHeights,
          cursor,
          middlePageAvailable,
        ),
        1,
      );

    pages.push({
      startIndex: cursor,
      endIndex: cursor + count,
      showHeader: false,
      showBottom: false,
      showFooter: false,
    });

    cursor += count;
  }

  // Guarantee: the gst-splitup table, signing area and footer must
  // always appear somewhere. If for any reason the loop above ended
  // without ever producing a footer page (e.g. rows so tall that the
  // "does the remainder fit as a final page" check never passed),
  // force the last page to carry them rather than silently dropping
  // them. It may render slightly tight in that edge case, but nothing
  // goes missing.
  const lastPage =
    pages[pages.length - 1];

  if (
    lastPage &&
    !lastPage.showFooter
  ) {
    lastPage.showBottom = true;
    lastPage.showFooter = true;
  }

  return pages;
};

const renderPage = async (
  page: HTMLElement,
) => {
  return html2canvas(
    page,
    {
      scale: 2,
      useCORS: true,
      backgroundColor:
        '#ffffff',
      scrollX: 0,
      scrollY: 0,
    },
  );
};

export const downloadInvoicePdf =
  async (
    element: HTMLElement,
    invoiceNumber: string,
  ) => {
    try {
      const selectors =
        getSelectors(element);

      const sourcePage =
        element.querySelector(
          selectors.page,
        ) as HTMLElement | null;

      if (!sourcePage) {
        throw new Error(
          'Invoice page not found',
        );
      }

      const sourceTable =
        sourcePage.querySelector(
          selectors.table,
        ) as HTMLTableElement | null;

      if (!sourceTable) {
        throw new Error(
          'Invoice table not found',
        );
      }

      const rows =
        getInvoiceRows(
          sourceTable,
        );

      if (!rows.length) {
        throw new Error(
          'Invoice rows not found',
        );
      }

      // Wait for all fonts (including Tamil/complex-script fallback
      // fonts) to finish loading before measuring, so heights aren't
      // read mid-layout-shift.
      if (
        document.fonts &&
        document.fonts.ready
      ) {
        await document.fonts
          .ready;
      }

      const { layout, rowHeights } =
        measureLayout(
          sourcePage,
          selectors,
          rows,
        );

      const plan = planPages(
        rowHeights,
        layout,
      );

      const pages: PdfPage[] =
        finalizePages(
          sourcePage,
          selectors,
          rows,
          plan,
        );

      const totalRows =
        pages.reduce(
          (
            total,
            page,
          ) =>
            total +
            page.rows.length,
          0,
        );

      console.log(
        'Invoice PDF layout:',
        layout,
      );

      console.log(
        'Invoice PDF pages:',
        pages.map(
          (page) => ({
            rows:
              page.rows.length,
            showHeader:
              page.showHeader,
            showBottom:
              page.showBottom,
            showFooter:
              page.showFooter,
          }),
        ),
      );

      console.log(
        'Total invoice rows:',
        totalRows,
        'of',
        rows.length,
      );

      if (
        totalRows !==
        rows.length
      ) {
        console.warn(
          'Row count mismatch — some invoice rows may be missing from the PDF plan.',
        );
      }

      const pdf =
        new jsPDF({
          orientation:
            'portrait',
          unit: 'mm',
          format: 'a4',
        });

      const pageWidth =
        pdf.internal.pageSize.getWidth();

      const pageHeight =
        pdf.internal.pageSize.getHeight();

      for (
        let index = 0;
        index < pages.length;
        index++
      ) {
        const pageData =
          pages[index];

        const invoicePage =
          createPage(
            sourcePage,
            selectors,
            pageData.rows,
            pageData.showHeader,
            pageData.showBottom,
            pageData.showFooter,
          );

        document.body.appendChild(
          invoicePage,
        );

        const canvas =
          await renderPage(
            invoicePage,
          );

        const imageData =
          canvas.toDataURL(
            'image/png',
          );

        if (index > 0) {
          pdf.addPage();
        }

        pdf.addImage(
          imageData,
          'PNG',
          0,
          0,
          pageWidth,
          pageHeight,
        );

        invoicePage.remove();
      }

      for (
        let index = 1;
        index <= pages.length;
        index++
      ) {
        pdf.setPage(index);

        pdf.setDrawColor(
          0,
          0,
          0,
        );

        pdf.setLineWidth(
          0.3,
        );

        pdf.rect(
          5,
          5,
          pageWidth - 10,
          pageHeight - 10,
        );
      }

      pdf.save(
        `Invoice-${invoiceNumber}.pdf`,
      );
    } catch (error) {
      console.error(
        'Invoice PDF generation failed:',
        error,
      );
    }
  };