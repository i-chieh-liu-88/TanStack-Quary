import { useQuery } from "@tanstack/react-query";
import { Spinner } from "../components/atoms/spinner.atm";

type TUser = {
  id: number;
  email: string;
  name: string;
  phone: string;
  username: string;
  website: string;
  company: {
    bs: string;
    catchPhrase: string;
    name: string;
  };
  address: {
    city: string;
    geo: {
      lat: string;
      lng: string;
    };
    street: string;
    suite: string;
    zipcode: string;
  };
};

export function IndexPage() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["users"],
    queryFn: fetchData,
  });

  if (isPending) {
    return <Spinner isFullScreen />;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <>
      <ul>
        {data.map((item: TUser) => {
          return <li>{item.name}</li>;
        })}
      </ul>
    </>
  );
}

async function fetchData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("Error loading users");
  }

  return response.json();
}
