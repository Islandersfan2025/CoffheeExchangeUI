import { Trans, t } from "@lingui/macro";

import PageTitle from "components/PageTitle/PageTitle";

export function DashboardPageTitle({ tradePageVersion }: { tradePageVersion: number }) {
  return (
    <PageTitle
      title={t`Tokens`}
      subtitle={
        tradePageVersion === 1 ? (
          <>
            <Trans>
              COFF Token is the utility and governance token. Accrues 30% and 27% of all markets' generated fees,
              respectively.
            </Trans>
            <br />
            <Trans>
              CFLP is the liquidity provider token for Coffhee markets. Accrues 70% of the markets' generated fees.
            </Trans>
          </>
        ) : (
          <>
            <Trans>
              COFF is the utility and governance token. Accrues 30% and 27% of all markets' generated fees,
              respectively.
            </Trans>
            <br />
            <Trans>
              CFLP is the liquidity provider token for Coffhee markets. Accrues 63% of the markets' generated fees.
            </Trans>
          </>
        )
      }
    />
  );
}
