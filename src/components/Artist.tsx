import * as React from 'react';
import { useMemo, useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid2';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { artists } from '../data/artists';
import { useParams, useNavigate } from 'react-router-dom';
import { BsInstagram } from 'react-icons/bs';
import { GoBrowser } from 'react-icons/go';
import { RxOpenInNewWindow } from 'react-icons/rx';
import { BiArrowBack } from 'react-icons/bi';
import useImages from '../hooks/useImages';
import Artwork from './Artwork';

const Artist = () => {
    const { name } = useParams();
    const navigateTo = useNavigate();
    const { getFullImagePath } = useImages();

    const artist = useMemo(() => artists.find((a) => a.paramName === name) ?? null, [name]);

    useEffect(() => {
        if (!artist) navigateTo('/artists');
    }, [artist, navigateTo]);

    if (!artist) return null;

    const [heroImage, ...galleryImages] = artist.images ?? [];
    const hasVideos = !!artist.videos?.length;

    return (
        <Container maxWidth={'lg'} sx={{ py: 3 }}>
            <Button onClick={() => navigateTo('/artists')} startIcon={<BiArrowBack />}>
                {'Back to artists'}
            </Button>

            {/* Header: name + links, shown once */}
            <Stack alignItems={'center'} spacing={1} sx={{ my: 3 }}>
                <Typography variant={'h3'} component={'h1'} align={'center'}>
                    {artist.name}
                </Typography>
                <Stack direction={'row'} spacing={1} flexWrap={'wrap'} justifyContent={'center'}>
                    {artist.instagram && (
                        <Button
                            size={'small'}
                            href={artist.instagram.link}
                            target={'_blank'}
                            rel={'noopener noreferrer'}
                            startIcon={<BsInstagram />}
                            endIcon={<RxOpenInNewWindow />}
                            sx={{ textTransform: 'none' }}
                        >
                            {artist.instagram.handle}
                        </Button>
                    )}
                    {artist.website && (
                        <Button
                            size={'small'}
                            href={artist.website}
                            target={'_blank'}
                            rel={'noopener noreferrer'}
                            startIcon={<GoBrowser />}
                            endIcon={<RxOpenInNewWindow />}
                            sx={{ textTransform: 'none' }}
                        >
                            {artist.website}
                        </Button>
                    )}
                </Stack>
            </Stack>

            <Divider sx={{ mb: 4 }} />

            <Grid container={true} spacing={{ xs: 3, md: 6 }} alignItems={'flex-start'}>
                {heroImage && (
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Artwork image={heroImage} folder={'artists'} />
                    </Grid>
                )}
                <Grid size={{ xs: 12, md: heroImage ? 5 : 12 }}>
                    <Stack spacing={2} sx={{ maxWidth: '65ch' }}>
                        {artist.bio?.map((bioItem) => (
                            <Typography
                                key={bioItem.substring(0, 15)}
                                variant={'body1'}
                                sx={{ lineHeight: 1.8 }}
                                component={'div'}
                                // ONLY HARD-CODED SAFE HTML
                                dangerouslySetInnerHTML={{ __html: bioItem }}
                            />
                        ))}
                    </Stack>
                </Grid>
            </Grid>

            {(galleryImages.length > 0 || hasVideos) && (
                <>
                    <Divider sx={{ my: 5 }} />
                    <Box sx={{ columnCount: { xs: 1, sm: 2, md: 3 }, columnGap: 3 }}>
                        {galleryImages.map((image) => (
                            <Box key={image.src} sx={{ breakInside: 'avoid', mb: 3 }}>
                                <Artwork image={image} folder={'artists'} />
                            </Box>
                        ))}
                        {artist.videos?.map((video) => (
                            <Box key={video.src} sx={{ breakInside: 'avoid', mb: 3 }}>
                                <Box
                                    component={'video'}
                                    src={getFullImagePath(video.src, 'artists')}
                                    controls={true}
                                    autoPlay={true}
                                    loop={true}
                                    muted={true}
                                    playsInline={true}
                                    sx={{ display: 'block', width: '100%', borderRadius: 1, boxShadow: 3 }}
                                />
                            </Box>
                        ))}
                    </Box>
                </>
            )}
        </Container>
    );
};

export default Artist;