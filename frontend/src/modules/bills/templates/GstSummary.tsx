import {
  Box,
  Typography,
} from '@mui/material';

type Row = {
  gstPercentage: number;

  taxableAmount: number;

  cgst: number;

  sgst: number;

  totalTax: number;
};

type Props = {
  rows: Row[];
};

function GstSummary({
  rows,
}: Props) {
  return (
    <Box
      sx={{
        mt: 2,
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        GST Summary
      </Typography>

      <table
        style={{
          width: '100%',
          borderCollapse:
            'collapse',
          fontSize: '12px',
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                border:
                  '1px solid black',
                padding: 4,
              }}
            >
              GST %
            </th>

            <th
              style={{
                border:
                  '1px solid black',
                padding: 4,
              }}
            >
              Taxable
            </th>

            <th
              style={{
                border:
                  '1px solid black',
                padding: 4,
              }}
            >
              CGST
            </th>

            <th
              style={{
                border:
                  '1px solid black',
                padding: 4,
              }}
            >
              SGST
            </th>

            <th
              style={{
                border:
                  '1px solid black',
                padding: 4,
              }}
            >
              Tax
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map(
            (row) => (
              <tr
                key={
                  row.gstPercentage
                }
              >
                <td
                  style={{
                    border:
                      '1px solid black',
                    padding: 4,
                    textAlign:
                      'center',
                  }}
                >
                  {
                    row.gstPercentage
                  }
                  %
                </td>

                <td
                  style={{
                    border:
                      '1px solid black',
                    padding: 4,
                    textAlign:
                      'right',
                  }}
                >
                  ₹
                  {row.taxableAmount.toFixed(
                    2,
                  )}
                </td>

                <td
                  style={{
                    border:
                      '1px solid black',
                    padding: 4,
                    textAlign:
                      'right',
                  }}
                >
                  ₹
                  {row.cgst.toFixed(
                    2,
                  )}
                </td>

                <td
                  style={{
                    border:
                      '1px solid black',
                    padding: 4,
                    textAlign:
                      'right',
                  }}
                >
                  ₹
                  {row.sgst.toFixed(
                    2,
                  )}
                </td>

                <td
                  style={{
                    border:
                      '1px solid black',
                    padding: 4,
                    textAlign:
                      'right',
                  }}
                >
                  ₹
                  {row.totalTax.toFixed(
                    2,
                  )}
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </Box>
  );
}

export default GstSummary;