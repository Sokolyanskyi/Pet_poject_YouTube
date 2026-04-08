type ProfilePageProps = {
    params: Promise<{ profileId: string }>;
}
export default async function ProfilePage({ params }: ProfilePageProps) {
    const profileId = await params;
    console.log("params:", profileId)

    return <h1>Profile Page: {profileId.profileId}</h1>
}