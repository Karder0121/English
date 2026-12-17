import PracticeTabs from "@/components/PracticeTabs";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PracticeTabs />
      {children}
    </>
  );
}
