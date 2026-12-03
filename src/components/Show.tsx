import * as React from 'react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import './Artists.css';
import useImages from '../hooks/useImages';
import { BiArrowBack } from 'react-icons/bi';
import { Box, Divider, Stack } from '@mui/material';
import Artwork from './Artwork';

const Show = () => {
    const { name } = useParams();
    const navigateTo = useNavigate();
    const { getFullImagePath, getShowByName } = useImages();

    const show = getShowByName(name ?? '');

    useEffect(() => {
        if (show === null) {
            navigateTo('/shows');
        }
    }, [show]);

    if (!show) return null

    const showImages = show.images ?? [];
    const hasVideos = !!show.videos?.length;


    return (
        <Container maxWidth={'lg'} sx={{ py: 3 }}>
            <Button onClick={() => navigateTo('/shows')} startIcon={<BiArrowBack />}>
                {'Back to shows'}
            </Button>
            <Grid justifyContent={'center'} container={true} spacing={2}>
                <Grid
                    justifyContent={'center'}
                    alignItems={'stretch'}
                    size={12}
                    sx={{ display: 'flex', flexDirection: 'column', pb: 2 }}
                >
                    {show?.superDisplayName
                        ? (
                            <Typography align={'center'} variant={'h5'}>
                                {show?.superDisplayName}
                            </Typography>
                        )
                        : null}
                    <Typography align={'center'} variant={'h4'}>
                        {show?.displayName}
                    </Typography>
                </Grid>
                <Grid
                    container={true}
                    sx={{ display: 'flex', flexDirection: 'row' }}
                >
                    {show?.featuredImage && (
                        <Grid
                            size={{
                                xs: 12,
                                md: 7
                            }}
                        >
                            <img className={'image-rounded'} width={'100%'} src={getFullImagePath(show.featuredImage.src, 'shows')} />
                            {show?.featuredImage?.text && (
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    {show.featuredImage.text}
                                </Typography>
                            )}
                        </Grid>
                    )}
                    <Grid
                        size={{
                            xs: 12,
                            md: 5
                        }}
                        sx={{ pl: 3 }}
                    >
                        <Stack gap={1} marginBottom={3}>
                            {show?.descriptionBold?.map((paragraph) => (
                                <Typography
                                    key={paragraph.substring(10)}
                                    variant={'body1'}
                                    sx={{
                                        fontWeight: 'bold',
                                        textUnderlineOffset: 5,
                                        textDecoration: 'underline'
                                    }}
                                >
                                    {paragraph}
                                </Typography>
                            ))}
                        </Stack>
                        {show?.description?.map((paragraph) => (
                            <Typography
                                key={paragraph.substring(10)}
                                variant={'body1'}
                                sx={{ pb: 2 }}
                            >
                                {/* ONLY HARD-CODED SAFE HTML */}
                                <div dangerouslySetInnerHTML={{ __html: paragraph }}></div>
                            </Typography>
                        ))}
                        {show?.artistParamName
                            ? (
                                <Button
                                    onClick={() => navigateTo(`/artists/${show.artistParamName}`)}
                                    sx={{ paddingX: 0 }}
                                >
                                    <Typography variant={'body1'}>
                                        {'More about the artist'}
                                    </Typography>
                                </Button>
                            )
                            : null}
                    </Grid>
                </Grid>
            </Grid>
            {(showImages.length > 0 || hasVideos) && (
                <>
                    <Divider sx={{ my: 5 }} />
                    <Box sx={{ columnCount: { xs: 1, sm: 2, md: 3 }, columnGap: 3 }}>
                        {showImages.map((image) => (
                            <Box key={image.src} sx={{ breakInside: 'avoid', mb: 3 }}>
                                <Artwork image={image} folder={'shows'} />
                            </Box>
                        ))}
                    </Box>
                </>
            )}
            {show?.videos?.map((video) => (
                <Grid
                    key={video.src}
                    sx={{
                        padding: 2
                    }}
                >
                    {video.type === 'YouTube'
                        ? (
                            <iframe
                                width={'100%'}
                                height={'355px'}
                                src={video.src}
                                title={video.text}
                                allow={'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'}
                                referrerPolicy={'strict-origin-when-cross-origin'}
                                allowFullScreen={true}
                            />
                        )
                        : (
                            <video
                                controls={true}
                                src={video.src}
                                width={'100%'}
                                height={'355px'}
                                autoPlay={true}
                                loop={true}
                                muted={true}
                            />
                        )}
                </Grid>
            ))}
        </Container>
    )

};

export default Show;
