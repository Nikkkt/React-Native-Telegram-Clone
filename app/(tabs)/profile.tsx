import { Ionicons } from '@expo/vector-icons';
import { useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen() {
    const insets = useSafeAreaInsets();
    const scrollY = useRef(new Animated.Value(0)).current;

    // Shrink the avatar
    const avatarScale = scrollY.interpolate({
        inputRange: [0, 100],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    // Fade out the avatar
    const avatarOpacity = scrollY.interpolate({
        inputRange: [0, 80],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    // Slide the name up into the header
    const nameTranslateY = scrollY.interpolate({
        inputRange: [0, 145],
        outputRange: [0, -145],
        extrapolate: 'clamp',
    });

    // Fade out the status
    const statusOpacity = scrollY.interpolate({
        inputRange: [0, 60],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    // Fade in the top header background
    const headerBgOpacity = scrollY.interpolate({
        inputRange: [80, 130],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    return (
        <View className="flex-1 bg-black">

            {/* --- ANIMATED FIXED HEADER --- */}
            <Animated.View
                // THE FIX: "box-none" lets you tap the posts underneath the invisible parts of this container!
                pointerEvents="box-none"
                style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    height: 220 + insets.top,
                    zIndex: 10,
                }}
            >
                {/* Solid Background */}
                <Animated.View style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    // THE FIX: Force it to only be as tall as a standard top bar, not the whole 220px!
                    height: insets.top + 56,
                    backgroundColor: '#1c1c1d',
                    opacity: headerBgOpacity,
                    borderBottomWidth: 1,
                    borderBottomColor: 'rgba(255,255,255,0.05)'
                }} />

                {/* Fixed Top Icons */}
                <View
                    className="flex-row justify-between w-full px-4"
                    style={{ paddingTop: insets.top + 10, zIndex: 20 }}
                    pointerEvents="box-none"
                >
                    <TouchableOpacity>
                        <Ionicons name="qr-code-outline" size={24} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="ellipsis-vertical" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Moving Content (Avatar & Name) */}
                <Animated.View
                    pointerEvents="none" // Name doesn't need to be clickable while moving
                    style={{ alignItems: 'center', transform: [{ translateY: nameTranslateY }] }}
                >
                    <Animated.Image
                        source={{ uri: 'https://ui-avatars.com/api/?name=Nikita+Terpilovskyi&background=333&color=fff&size=200' }}
                        style={{
                            width: 96, height: 96, borderRadius: 48,
                            marginTop: 10,
                            opacity: avatarOpacity,
                            transform: [{ scale: avatarScale }]
                        }}
                    />
                    <View className="items-center mt-3">
                        <Text className="text-white text-[22px] font-bold">Nikita Terpilovskyi</Text>
                        <Animated.Text className="text-[#2AABEE] text-[15px] mt-0.5" style={{ opacity: statusOpacity }}>
                            online
                        </Animated.Text>
                    </View>
                </Animated.View>
            </Animated.View>

            {/* --- SCROLLABLE CONTENT --- */}
            <Animated.ScrollView
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: 210 + insets.top }}
            >

                {/* Action Buttons Row */}
                <View className="flex-row justify-between px-3 mt-2">
                    <TouchableOpacity className="flex-1 bg-[#1c1c1d] items-center py-3 mx-1 rounded-2xl">
                        <Ionicons name="camera-outline" size={26} color="white" />
                        <Text className="text-white text-[13px] font-medium mt-1">Set Photo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 bg-[#1c1c1d] items-center py-3 mx-1 rounded-2xl">
                        <Ionicons name="pencil" size={26} color="white" />
                        <Text className="text-white text-[13px] font-medium mt-1">Edit Info</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 bg-[#1c1c1d] items-center py-3 mx-1 rounded-2xl">
                        <Ionicons name="settings-outline" size={26} color="white" />
                        <Text className="text-white text-[13px] font-medium mt-1">Settings</Text>
                    </TouchableOpacity>
                </View>

                {/* Info Details Card */}
                <View className="bg-[#1c1c1d] mx-3 mt-4 rounded-3xl p-5">
                    <View className="mb-5">
                        <Text className="text-white text-[17px]">+380 (66) 335 10 04</Text>
                        <Text className="text-[#8e8e93] text-[14px] mt-0.5">Mobile</Text>
                    </View>
                    <View className="mb-5">
                        <Text className="text-white text-[17px]">Odesa na zv'yazku</Text>
                        <Text className="text-[#8e8e93] text-[14px] mt-0.5">Bio</Text>
                    </View>
                    <View className="mb-5">
                        <Text className="text-white text-[17px]">@NikitaTerpilovskyi</Text>
                        <Text className="text-[#8e8e93] text-[14px] mt-0.5">Username</Text>
                    </View>
                    <View>
                        <Text className="text-white text-[17px]">Jan 29, 2006 (20 years old)</Text>
                        <Text className="text-[#8e8e93] text-[14px] mt-0.5">Birthday</Text>
                    </View>
                </View>

                {/* Tabs Row */}
                <View className="flex-row items-center px-4 mt-6">
                    <TouchableOpacity className="bg-[#1c1c1d] px-4 py-1.5 rounded-full">
                        <Text className="text-[#2AABEE] font-semibold text-[15px]">Posts</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="px-4 py-1.5 ml-1">
                        <Text className="text-[#8e8e93] font-medium text-[15px]">Archived Posts</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="px-4 py-1.5 ml-1 flex-row items-center">
                        <Text className="text-[#8e8e93] font-medium text-[15px]">Gifts 🎁</Text>
                    </TouchableOpacity>
                </View>

                {/* Empty Posts State */}
                <View className="items-center justify-center mt-12 mb-10">
                    <Text className="text-white text-[22px] font-bold mb-2">No posts yet...</Text>
                    <Text className="text-[#8e8e93] text-[15px] text-center px-10 mb-6 leading-6">
                        Publish photos and videos to display on your profile page
                    </Text>
                    <TouchableOpacity className="bg-[#2AABEE] px-6 py-3.5 rounded-full flex-row items-center shadow-lg">
                        <Ionicons name="camera" size={22} color="white" />
                        <Text className="text-white font-semibold text-[16px] ml-2">Add a post</Text>
                    </TouchableOpacity>
                </View>

                {/* Extra height so you can actually scroll up far enough! */}
                <View className="h-80" />
            </Animated.ScrollView>

        </View>
    );
}