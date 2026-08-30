import type { Metadata } from "next";
import Link from "next/link";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Chip from "@mui/material/Chip";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/SectionCard";
import { getClients } from "@/lib/api/engagement.api";

export const metadata: Metadata = {
  title: "Clients",
};

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Clients"
        description="Firms and entities linked to your workspace."
      />
      <SectionCard>
        <Table size="small" aria-label="Clients">
          <TableHead>
            <TableRow className="bg-slate-50">
              <TableCell>Client</TableCell>
              <TableCell>Country</TableCell>
              <TableCell align="right">Active engagements</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {clients.map((c) => (
              <TableRow key={c.id} hover>
                <TableCell className="font-medium text-slate-900">{c.name}</TableCell>
                <TableCell className="text-slate-600">{c.country}</TableCell>
                <TableCell align="right">
                  <Chip size="small" label={c.engagementsActive} variant="outlined" />
                </TableCell>
                <TableCell align="right">
                  {c.engagementsActive > 0 && c.engagementId ? (
                    <Link
                      href={`/engagements/${c.engagementId}`}
                      className="text-sm font-medium text-blue-700 hover:underline"
                    >
                      Open file
                    </Link>
                  ) : (
                    <span className="text-sm text-slate-400">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SectionCard>
    </Stack>
  );
}
