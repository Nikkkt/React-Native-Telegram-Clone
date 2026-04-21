import { Image, Text, TouchableOpacity, View } from 'react-native';

interface ChatListItemProps {
    name: string;
    lastMessage: string;
    time: string;
    avatarUrl: string;
    unreadCount?: number;
}

export default function ChatListItem({ name, lastMessage, time, avatarUrl, unreadCount }: ChatListItemProps) {
    return (
        <TouchableOpacity className="flex-row items-center p-4 bg-[#1c1c1d] border-b border-black">

            {/* Avatar */}
            <Image
                source={{ uri: avatarUrl }}
                className="w-14 h-14 rounded-full bg-gray-800"
            />

            {/* Chat Details */}
            <View className="flex-1 ml-4 justify-center">

                {/* Top Row: Name & Time */}
                <View className="flex-row justify-between items-center mb-1">
                    {/* FIX: flex-1 ensures a long name won't push the time text off-screen */}
                    <Text className="flex-1 text-base font-semibold text-white mr-2" numberOfLines={1}>
                        {name}
                    </Text>
                    <Text className="text-xs text-gray-500">{time}</Text>
                </View>

                {/* Bottom Row: Message & Badge */}
                <View className="flex-row items-center justify-between">
                    {/* THE FIX: flex-1 forces the text to truncate BEFORE hitting the badge */}
                    <Text className="flex-1 text-sm text-gray-400 mr-2" numberOfLines={1}>
                        {lastMessage}
                    </Text>

                    {/* Unread Badge */}
                    {unreadCount && unreadCount > 0 ? (
                        <View className="bg-[#2AABEE] rounded-full min-w-[24px] h-6 px-1 items-center justify-center">
                            <Text className="text-white text-[11px] font-bold">{unreadCount}</Text>
                        </View>
                    ) : null}
                </View>

            </View>
        </TouchableOpacity>
    );
}