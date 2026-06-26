import Container from '@/components/ui/Container';

export const metadata = { title: 'Admin' };

// TODO (Phase 6): guarded admin dashboard with product CRUD + orders. Placeholder for P1.
export default function AdminPage() {
  return (
    <Container className="pt-32 pb-24 lg:pt-40">
      <h1 className="mb-4 font-serif text-4xl sm:text-5xl">Admin</h1>
      <p className="max-w-md text-ash">
        The admin dashboard (product CRUD, inventory, orders) ships in Phase 6.
      </p>
    </Container>
  );
}
