import SearchForm from "@/components/SearchForm";
export default function Home({
  searchParams,
}: {
  searchParams: { query: string };
}) {
  const { query } = searchParams;
  return (
    <>
      <section className="pink_container">
        <p className="tag">pitch, vote and Grow</p>
        <h1 className="heading">
          Pitch you startup
          <br />
          Connect with Entrepreneurs
        </h1>
        <p className="sub-heading">
          Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions
        </p>
        <SearchForm query={query} />
      </section>
    </>
  );
}
