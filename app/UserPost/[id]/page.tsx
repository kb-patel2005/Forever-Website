import UserPostsClient from "./UserPostsClient";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function UserPostsPage({ params }: PageProps) {

   const { id } = await params;

  return <UserPostsClient id={id } />;
}
