import { useRouter } from "next/router";

export default function BlogPost() {
    const router = useRouter();
    const {slug} = router.query;

    return <h1>slug:{slug}</h1>
}