type VideoPageProps = {
    params: Promise<{ videoId: string }>;
}
export default async function VideoPage({ params }: VideoPageProps) {
   const videoId = await params;
    console.log("params:", videoId)

    return <h1>Video Page: {videoId.videoId}</h1>
}