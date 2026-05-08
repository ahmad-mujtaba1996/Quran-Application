import QuranKemenag from "quran-kemenag";
import { Surah } from "quran-kemenag/dist/intefaces";
import React, { useEffect, useState } from "react";
import { Text, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Box, Circle, Col, Line, Padder, Row, ScaledText } from "urip-rn-kit";
import Colors from "../constants/color_constant";
import Images from "../assets/images";


interface HomeScreenProps {
    navigation: any
}

const HomeScreen = (props: HomeScreenProps) => {
    const [listOfSurah, setListOfSurah]: [listOfSurah: Surah[], setListOfSurah: (value: any) => void] = useState([]);

    React.useEffect(() => {
        getData();
    }, [])

    const getData = async () => {
        const fetchQuranSurahs = new QuranKemenag();
        const data = await fetchQuranSurahs.getListSurah();
        setListOfSurah(data);
    }

    return (
        <SafeAreaView>
            <FlatList
                data={listOfSurah}
                keyExtractor={s => `${s.surah_id}`}
                renderItem={({ item, index }) => {
                    const onPress = () => {
                        console.log(item.surah_id);
                        props.navigation.navigate('Detail', {
                            surahNumber: item.surah_id
                        })
                    }
                    return <SurahItem key={index} data={item} onPress={onPress} />
                }}
            />
        </SafeAreaView>
    );
};

interface SurahItemsProps {
    data: Surah
    onPress?: () => void
}

const SurahItem = (props: SurahItemsProps) => {
    return (
        <Col onPress={props.onPress}>
            <Padder horizontal={10} vertical={5}>
                <Row height={60}>
                    <Col justifyCenter>
                        <Box backgroundImage={Images.num_bg} height={35} width={35} justifyCenter alignCenter>
                            <ScaledText size={13}>{props.data.surah_id}</ScaledText>
                        </Box>
                    </Col>
                    <Col size={3} justifyCenter>
                        <ScaledText size={18} bold>{props.data.surah_name}</ScaledText>
                        <ScaledText color={Colors.grey2}>{`${props.data.surah_verse_count} verses`}</ScaledText>
                    </Col>
                    <Col size={3} justifyCenter alignEnd>
                        <ScaledText color={Colors.purple1} size={20}>{props.data.surah_name_arabic}</ScaledText>
                    </Col>
                </Row>
                <Line size={0.5} color={Colors.grey2} />
            </Padder>
        </Col>
    )
}

export default HomeScreen;
