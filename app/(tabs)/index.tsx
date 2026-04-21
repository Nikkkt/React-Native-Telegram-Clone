import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatListItem from '../../components/ChatListItem';

const MOCK_CHATS = [
  { id: '1', name: 'React Native Devs', lastMessage: 'Does anyone know how to fix this NativeWind error?', time: '10:42 AM', avatarUrl: 'https://ui-avatars.com/api/?name=RN&background=0D8ABC&color=fff', unreadCount: 3 },
  { id: '2', name: 'Pavel Durov', lastMessage: 'Great job on the new app structure!', time: 'Yesterday', avatarUrl: 'https://ui-avatars.com/api/?name=Pavel+Durov&background=random', unreadCount: 0 },
  { id: '3', name: 'ASP.NET Backend Team', lastMessage: 'The SignalR hub is ready for testing.', time: 'Tuesday', avatarUrl: 'https://ui-avatars.com/api/?name=NET&background=512BD4&color=fff', unreadCount: 1 }
];

const FOLDERS = [
  { name: 'folder1', badge: 27 },
  { name: 'folder2' },
  { name: 'folder3', badge: 11 },
  { name: 'folder4' },
];

export default function TabOneScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-[#1c1c1d]" style={{ paddingTop: insets.top }}>

      <View className="bg-[#242424] pt-2 pb-2" style={{ elevation: 10, zIndex: 10 }}>

        <View className="flex-row justify-between items-center px-4 py-2">
          <View className="flex-row items-center">
            <Text className="text-xl font-bold text-white tracking-wide">Telegram Clone</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View className="px-4 py-2">
          <View className="flex-row items-center bg-[#1c1c1d] rounded-xl px-3 py-2">
            <Ionicons name="search" size={20} color="#8e8e93" />
            <Text className="ml-2 text-[#8e8e93] text-base">Search Chats</Text>
          </View>
        </View>

        <View className="mt-2 justify-center">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, alignItems: 'center' }}>
            {FOLDERS.map((folder, index) => {
              const isActive = index === 0;
              return (
                <TouchableOpacity key={folder.name} className={`flex-row items-center px-4 py-1.5 mr-2 rounded-full ${isActive ? 'bg-[#1c1c1d]' : ''}`}>
                  <Text className={`font-medium text-[15px] ${isActive ? 'text-[#2AABEE]' : 'text-[#8e8e93]'}`}>{folder.name}</Text>
                  {folder.badge && (
                    <View className={`ml-1.5 px-1.5 py-0.5 rounded-full ${isActive ? 'bg-[#2AABEE]' : 'bg-[#3a3a3c]'}`}>
                      <Text className={`text-[10px] font-bold ${isActive ? 'text-white' : 'text-[#8e8e93]'}`}>{folder.badge}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      <ScrollView className="flex-1 bg-[#1c1c1d]">
        <View className="pt-2" />
        {MOCK_CHATS.map((chat) => (
          <ChatListItem
            key={chat.id}
            name={chat.name}
            lastMessage={chat.lastMessage}
            time={chat.time}
            avatarUrl={chat.avatarUrl}
            unreadCount={chat.unreadCount}
          />
        ))}
        <View className="h-24" />
      </ScrollView>

      <TouchableOpacity className="absolute bottom-4 right-4 w-14 h-14 bg-[#2AABEE] rounded-full items-center justify-center shadow-lg shadow-black" style={{ elevation: 10, zIndex: 10 }}>
        <Ionicons name="pencil" size={24} color="white" />
      </TouchableOpacity>

    </View>
  );
}