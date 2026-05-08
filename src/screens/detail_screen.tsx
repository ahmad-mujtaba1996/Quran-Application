import QuranKemenag from "quran-kemenag";
import React, { useEffect, useState } from "react";
import { Text, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Col, ImgIcon, Row, ScaledText, Box, Padder, Line, Gap, Circle } from "urip-rn-kit";
import Icons from "../assets/icons";
import Colors from "../constants/color_constant";
import Images from "../assets/images";
import { Verse } from "quran-kemenag/dist/intefaces";
import TrackPlayer, { Event, useTrackPlayerEvents } from 'react-native-track-player';

interface DetailScreenProps {
    navigation: any;
    route: any;
}

const DetailScreen = (props: DetailScreenProps) => {
    const [getSurah, setSurah]: [getSurah: any, setSurah: any] = useState(null);
    const [verses, setVerses]: [verses: any[], setVerses: any] = useState([]);

    useEffect(() => {
        const { surahNumber } = props.route.params;
        getSurahDetail(surahNumber);
    }, []);

    const getSurahDetail = async (surahId: number) => {
        const quranData = new QuranKemenag()
        const getSurahData = await quranData.getSurah(surahId);
        setSurah(getSurahData);
        setVerses(getSurahData.verses || []);
    }

    return (
        <SafeAreaView>
            <Row height={50} justifyCenter alignCenter>
                <Col justifyCenter alignCenter>
                    <ImgIcon source={Icons.back} size={35} tintColor={Colors.grey2} onPress={() => {
                        TrackPlayer.reset();
                        props.navigation.goBack()
                    }} />
                </Col>
                <Col size={5}>
                    <ScaledText color={Colors.purple1} weight="600" size={22}>{getSurah ? getSurah.surah_name : ''}</ScaledText>
                </Col>
            </Row>
            <Padder horizontal={20}>
                <Box justifyCenter alignCenter borderRadius={15.0} height={100} fullWidth backgroundImage={Images.background}>
                    <ScaledText color={Colors.white} size={16} bold>{getSurah ? getSurah.surah_name_arabic : ''}</ScaledText>
                    <Padder vertical={10.0}>
                        <Box height={2.0}>
                            <Line size={1.0} color={Colors.white}></Line>
                        </Box>
                    </Padder>
                    <ScaledText color={Colors.white} size={14} >{getSurah ? `${getSurah.surah_verse_count} Verses` : ''}</ScaledText>
                </Box>
            </Padder>
            <Gap vertical size={20} />
            <FlatList
                showsVerticalScrollIndicator={false}
                data={verses}
                keyExtractor={v => v.verse_id}
                renderItem={({ index, item }) => (
                    <VerseItem data={item} key={index} />
                )}
                ListFooterComponent={() => (
                    <Gap vertical size={200} />
                )}
            />
        </SafeAreaView>
    );
};

interface VersesItemProps {
    data: Verse
}

const VerseItem = (props: VersesItemProps) => {
    return (
        <Padder horizontal >
            <Col>
                <Row>
                    <Col>
                        <Padder horizontal>
                            <Box borderRadius={10.0} fullWidth color={Colors.grey3} height={45}>
                                <Row>
                                    <Col size={3} justifyCenter>
                                        <Padder horizontal>
                                            <Circle size={30} color={Colors.purple1}>
                                                <ScaledText color={Colors.white}>{props.data.verse_number}</ScaledText>
                                            </Circle>
                                        </Padder>
                                    </Col>
                                    <Col justifyCenter >
                                        <Row alignCenter justifyEnd>
                                            <ImgIcon source={Icons.play} tintColor={Colors.purple1} size={30} onPress={() => {
                                                playVerseAudio(props.data.verse_id);
                                            }} />
                                            <ImgIcon source={Icons.share} tintColor={Colors.purple1} size={25} onPress={() => { }} />
                                            <Gap />
                                        </Row>
                                    </Col>
                                </Row>
                            </Box>
                        </Padder>
                    </Col>
                </Row>
                <Row justifyEnd>
                    <Padder all>
                        <ScaledText right size={22}>{`${props.data.verse_arabic}`}</ScaledText>
                    </Padder>
                </Row>
                <Gap vertical />
                <Line />
                <Gap vertical />
            </Col>
        </Padder>
    )
}

// Play Audio Quran
const playVerseAudio = async (verseId: number) => {
    await TrackPlayer.reset();
    await TrackPlayer.add({
        id: `verse-${verseId}`,
        url: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${verseId}.mp3`,
        title: `Verse ${verseId}`,
        artist: 'Mishary Rashid Alafasy',
    });
    await TrackPlayer.setVolume(100);
    await TrackPlayer.play();
};

export default DetailScreen;