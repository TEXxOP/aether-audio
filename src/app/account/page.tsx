import Container from '@/components/ui/Container';

export const metadata = { title: 'Account' };

// TODO (Phase 6): real auth via NextAuth. Placeholder for P1.
export default function AccountPage() {
  return (
    <Container className="pt-32 pb-24 lg:pt-40">
      <h1 className="mb-4 font-serif text-4xl sm:text-5xl">Account</h1>
      <p className="max-w-md text-ash">
        Sign-in & order history arrive in Phase 6. The store is fully browsable and cart-enabled now.
      </p>
    </Container>
  );
}
