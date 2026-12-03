import { Box, Typography } from "@mui/material";
import useImages from "../hooks/useImages";

type ImageItem = { src: string; alt?: string; text?: string };

const Artwork = ({ image, folder }: { image: ImageItem; folder: string }) => {
    const { getFullImagePath } = useImages();
    return (
        <Box component={'figure'} sx={{ m: 0 }}>
            <Box
                component={'img'}
                src={getFullImagePath(image.src, folder)}
                alt={image.alt ?? ''}
                sx={{ display: 'block', width: '100%', height: 'auto', borderRadius: 1, boxShadow: 3 }}
            />
            {image.text && (
                <Typography
                    component={'figcaption'}
                    variant={'body2'}
                    color={'text.secondary'}
                    sx={{ pt: 1 }}
                    dangerouslySetInnerHTML={{ __html: image.text }}
                />
            )}
        </Box>
    );
};

export default Artwork;