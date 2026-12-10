import { getPayload } from "payload";
import config from '@payload-config'

const seed = async () => {
    // Get a local copy of Payload by passing your config
    const payload = await getPayload({config});

    const users = await payload.create({
        collection: 'users',
        data: {
            email: 'admin@gmail.com',
            password: 'admin123',
        },
    });

    // ... pages collection etc
}