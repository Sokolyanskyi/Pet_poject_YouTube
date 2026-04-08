type CategoryPageProps = {
    params: Promise<{ categoryId: string }>;
}
export default async function ProfilePage({ params }: CategoryPageProps) {
    const categoryId = await params;
    console.log("params:", categoryId)

    return <h1>Category Page: {categoryId.categoryId}</h1>
}