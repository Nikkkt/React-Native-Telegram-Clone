import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// --- MOCK DATA ---
const SETTINGS_GROUP_1 = [
  { id: '1', icon: 'person', color: '#2AABEE', title: 'Account', subtitle: 'Number, Username, Bio' },
  { id: '2', icon: 'chatbox-ellipses', color: '#F7931A', title: 'Chat Settings', subtitle: 'Wallpaper, Night Mode, Animations' },
  { id: '3', icon: 'lock-closed', color: '#34c759', title: 'Privacy & Security', subtitle: 'Last Seen, Devices, Passkeys' },
  { id: '4', icon: 'notifications', color: '#ff3b30', title: 'Notifications', subtitle: 'Sounds, Calls, Badges' },
  { id: '5', icon: 'pie-chart', color: '#2AABEE', title: 'Data and Storage', subtitle: 'Media download settings' },
  { id: '6', icon: 'folder', color: '#2AABEE', title: 'Chat Folders', subtitle: 'Sort chats into folders' },
  { id: '7', icon: 'laptop-outline', color: '#00c7be', title: 'Devices', subtitle: 'Manage connected devices' },
  { id: '8', icon: 'battery-half', color: '#ff9500', title: 'Power Saving', subtitle: 'Reduce power usage on low charge' },
  { id: '9', icon: 'globe', color: '#af52de', title: 'Language', subtitle: 'English' },
];

const SETTINGS_GROUP_2 = [
  { id: '10', icon: 'star', color: '#af52de', title: 'Telegram Premium' },
  { id: '11', icon: 'star-outline', color: '#ff9500', title: 'Telegram Stars' },
  { id: '12', icon: 'wallet', color: '#2AABEE', title: 'Wallet' },
  { id: '13', icon: 'briefcase', color: '#ff2d55', title: 'Telegram Business' },
  { id: '14', icon: 'gift', color: '#ff9500', title: 'Send a Gift' },
];

const SETTINGS_GROUP_HELP = [
  { id: '15', icon: 'chatbubbles', color: '#ff9500', title: 'Ask a Question' },
  { id: '16', icon: 'help-circle', color: '#2AABEE', title: 'Telegram FAQ' },
  { id: '17', icon: 'bulb', color: '#af52de', title: 'Telegram Features' },
  { id: '18', icon: 'shield-checkmark', color: '#34c759', title: 'Privacy Policy' },
];

// Reusable component for each row
function SettingsItem({ icon, color, title, subtitle, isLast }: any) {
  return (
    <TouchableOpacity className="flex-row items-center pl-4 py-2 bg-[#2c2c2e]">
      {/* Icon Box */}
      <View
        className="w-8 h-8 rounded-lg items-center justify-center"
        style={{ backgroundColor: color }}
      >
        <Ionicons name={icon} size={18} color="white" />
      </View>

      {/* Text Content */}
      <View className={`flex-1 ml-4 justify-center py-2 pr-4 ${!isLast ? 'border-b border-[#1c1c1d]' : ''}`}>
        <Text className="text-white text-[16px] font-medium">{title}</Text>
        {subtitle && (
          <Text className="text-[#8e8e93] text-[13px] mt-0.5">{subtitle}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-[#1c1c1d]" style={{ paddingTop: insets.top }}>

      {/* Top Header Icons */}
      <View className="flex-row justify-end items-center px-4 py-2 mt-2">
        <TouchableOpacity className="mr-4">
          <Ionicons name="search" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

        {/* Profile Section */}
        <View className="items-center mt-2 mb-6">
          <View className="relative">
            <Image
              source={{ uri: 'https://ui-avatars.com/api/?name=Nikita+Terpilovskyi&background=333&color=fff&size=200' }}
              className="w-24 h-24 rounded-full"
            />
            {/* Floating Camera Button */}
            <TouchableOpacity className="absolute bottom-0 right-0 w-8 h-8 bg-[#2AABEE] rounded-full items-center justify-center border-[3px] border-[#1c1c1d]">
              <Ionicons name="camera" size={14} color="white" />
            </TouchableOpacity>
          </View>

          <Text className="text-white text-2xl font-bold mt-3">Nikita Terpilovskyi</Text>
          <Text className="text-[#8e8e93] text-[15px] mt-1">+380 (66) 335 10 04 • @NikitaTerpilovskyi</Text>
        </View>

        {/* Group 1: Main Settings */}
        <View className="bg-[#2c2c2e] mx-4 rounded-2xl overflow-hidden mb-4">
          {SETTINGS_GROUP_1.map((item, index) => (
            <SettingsItem
              key={item.id}
              {...item}
              isLast={index === SETTINGS_GROUP_1.length - 1}
            />
          ))}
        </View>

        {/* Group 2: Premium & Commerce */}
        <View className="bg-[#2c2c2e] mx-4 rounded-2xl overflow-hidden mb-4">
          {SETTINGS_GROUP_2.map((item, index) => (
            <SettingsItem
              key={item.id}
              {...item}
              isLast={index === SETTINGS_GROUP_2.length - 1}
            />
          ))}
        </View>

        {/* Group 3: Help Section */}
        {/* FIX: Removed ALL bottom margin (mb) classes from this wrapper */}
        <View className="mx-4">
          <Text className="text-[#2AABEE] font-semibold text-[14px] ml-4 mb-2">Help</Text>
          <View className="bg-[#2c2c2e] rounded-2xl overflow-hidden">
            {SETTINGS_GROUP_HELP.map((item, index) => (
              <SettingsItem
                key={item.id}
                {...item}
                isLast={index === SETTINGS_GROUP_HELP.length - 1}
              />
            ))}
          </View>
        </View>

        {/* Footer Version Info */}
        {/* FIX: Set a strict mt-2 (8px) to hug the card above it perfectly */}
        <View className="items-center mt-2">
          <Text className="text-[#8e8e93] text-[13px]">Telegram for Android v12.6.4 (6666)</Text>
          <Text className="text-[#8e8e93] text-[13px]">store bundled arm64-v8a</Text>
        </View>

        {/* Bottom padding spacer to clear the tab bar */}
        <View className="h-5" />
      </ScrollView>

    </View>
  );
}