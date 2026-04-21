import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MOCK_CONTACTS = [
    { id: '1', name: 'Alice Smith', status: 'online', avatarUrl: 'https://ui-avatars.com/api/?name=Alice+Smith&background=0D8ABC&color=fff' },
    { id: '2', name: 'Bob Johnson', status: 'last seen at 10:45 AM', avatarUrl: 'https://ui-avatars.com/api/?name=Bob+Johnson&background=10B981&color=fff' },
    { id: '3', name: 'Charlie Brown', status: 'last seen yesterday', avatarUrl: 'https://ui-avatars.com/api/?name=Charlie+Brown&background=F59E0B&color=fff' },
    { id: '4', name: 'David Lee', status: 'last seen recently', avatarUrl: 'https://ui-avatars.com/api/?name=David+Lee&background=8B5CF6&color=fff' },
    { id: '5', name: 'Emma Davis', status: 'last seen within a week', avatarUrl: 'https://ui-avatars.com/api/?name=Emma+Davis&background=EC4899&color=fff' },
    { id: '6', name: 'Fiona Garcia', status: 'last seen recently', avatarUrl: 'https://ui-avatars.com/api/?name=Fiona+Garcia&background=EF4444&color=fff' },
    { id: '7', name: 'George Miller', status: 'last seen a long time ago', avatarUrl: 'https://ui-avatars.com/api/?name=George+Miller&background=6B7280&color=fff' },
];

export default function ContactsScreen() {
    const insets = useSafeAreaInsets();

    return (
        <View className="flex-1 bg-[#1c1c1d]" style={{ paddingTop: insets.top }}>

            <View className="flex-row justify-between items-center px-4 py-2 mt-2">
                <Text className="text-[22px] font-bold text-white tracking-wide">Contacts</Text>
                <TouchableOpacity>
                    <Ionicons name="filter-outline" size={24} color="white" />
                </TouchableOpacity>
            </View>

            <View className="px-4 py-2">
                <View className="flex-row items-center bg-[#2c2c2e] rounded-xl px-3 py-2">
                    <Ionicons name="search" size={20} color="#8e8e93" />
                    <Text className="ml-2 text-[#8e8e93] text-base">Search Contacts</Text>
                </View>
            </View>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                <View className="bg-[#2c2c2e] mx-4 my-2 rounded-2xl overflow-hidden">
                    <TouchableOpacity className="flex-row items-center px-4 py-3 border-b border-[#1c1c1d]">
                        <View className="w-10 h-10 rounded-full bg-[#2AABEE] items-center justify-center">
                            <Ionicons name="person-add" size={20} color="white" />
                        </View>
                        <Text className="text-white text-base font-medium ml-4">Invite Friends</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-row items-center px-4 py-3">
                        <View className="w-10 h-10 rounded-full bg-[#34c759] items-center justify-center">
                            <Ionicons name="call" size={20} color="white" />
                        </View>
                        <Text className="text-white text-base font-medium ml-4">Recent calls</Text>
                    </TouchableOpacity>
                </View>

                <View className="px-4 pt-4 pb-2">
                    <Text className="text-[#2AABEE] font-semibold text-[13px]">Sorted by last seen time</Text>
                </View>

                {MOCK_CONTACTS.map((contact) => (
                    <TouchableOpacity key={contact.id} className="flex-row items-center pl-4 py-2">
                        <Image source={{ uri: contact.avatarUrl }} className="w-12 h-12 rounded-full bg-gray-800" />
                        <View className="flex-1 ml-4 justify-center border-b border-[#2c2c2e] pb-3 pr-4 pt-1">
                            <Text className="text-white text-[16px] font-medium" numberOfLines={1}>{contact.name}</Text>
                            <Text className="text-[#8e8e93] text-[13px] mt-0.5" numberOfLines={1}>{contact.status}</Text>
                        </View>
                    </TouchableOpacity>
                ))}

                <View className="h-24" />
            </ScrollView>

            <TouchableOpacity className="absolute bottom-4 right-4 w-14 h-14 bg-[#2AABEE] rounded-full items-center justify-center shadow-lg shadow-black" style={{ elevation: 10, zIndex: 10 }}>
                <Ionicons name="person-add" size={24} color="white" />
            </TouchableOpacity>

        </View>
    );
}