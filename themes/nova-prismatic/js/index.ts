/**
 * Nova Prismatic
 * Made with the Valenced theme studio. Goes in the plugin template's `themes/` folder next to manifest.json.
 * Ash, Onyx are left out and keep Discord's colours.
 */

/// <reference types="@valenced/themes-api" />

import type { ThemeColors } from '@valenced/themes-api/types'

// @studio-appearance {}


const colors: ThemeColors = {
	semantic: {
		darker: {
			BACKGROUND_BASE_LOWER: '#1f1b31', // colours the fades behind the server profile bar and...
			BACKGROUND_BASE_LOWEST: '#170e26', // colours the outer app canvas behind the server rail and...
			BACKGROUND_BRAND: '#e2a0ff', // colours the selected Messages button in the server sidebar
			BACKGROUND_CODE: '#292440', // colours inline code and fenced-code backgrounds
			BACKGROUND_MOD_NORMAL: '#312b4b', // colours the Boost Goal pill background
			BACKGROUND_SURFACE_HIGH: '#292440', // fills raised cards and the ring around the unread Pinned...
			CHANNEL_BACKGROUND_DEFAULT: '#1f1b31', // colours the message-list background
			CHANNEL_ICON: '#b0b4cd', // colours channel icons for read channels and Channels & Roles
			CHAT_INPUT_ACTION_BUTTON_ICON_DEFAULT_TINT: '#e6d8ff', // colours the attachment, gift and microphone icons
			CHAT_INPUT_ICON_DEFAULT_TINT: '#e6d8ff', // colours the emoji-picker toggle in the composer
			CONTROL_OVERLAY_SECONDARY_BACKGROUND_DEFAULT: '#241f37', // colours the fill of secondary overlay buttons
			CONTROL_SECONDARY_BACKGROUND_DEFAULT: '#312b4b', // colours the fill of secondary and tertiary buttons
			EMBED_BACKGROUND: '#292440', // colours V2 container backgrounds
			ICON_MUTED: '#e6d8ff', // colours the emoji sheet handle
			ICON_SUBTLE: '#e6d8ff', // colours the back and search icons in this header
			INTERACTIVE_ICON_DEFAULT: '#e6d8ff', // colours the category glyphs and backspace icon
			INTERACTIVE_TEXT_ACTIVE: '#e6d8ff', // colours unread channel icons and unread indicators
			MESSAGE_MENTIONED_BACKGROUND_DEFAULT: '#e2a0ff15', // colours the background of messages that mention you,...
			MOBILE_CHANNEL_ITEM_BACKGROUND_SELECTED: '#312b4b',
			MOBILE_CHATINPUT_BACKGROUND_DEFAULT: '#312b4b', // colours the message-composer surface
			MOBILE_FLOATINGBAR_BACKGROUND: '#312b4b', // colours the floating profile-bar surface
			MOBILE_FLOATINGBAR_BACKGROUND_NAMEPLATE: '#292440', // colours the profile bar backing when a nameplate is active
			MOBILE_KEYBOARD_GAP_BACKGROUND: '#1f1b31', // colours the channel bottom inset behind the keyboard area
			PANEL_BG: '#1f1b31', // colours the server channel-list panel
			REDESIGN_CHANNEL_NAME_MUTED_TEXT: '#b0b4cd', // colours read channel names and Channels & Roles text
			REDESIGN_CHANNEL_NAME_TEXT: '#e6d8ff', // colours unread channel names in the server list
			STANDALONE_CHANNEL_CONTENT_BACKGROUND: '#312b4b', // colours the channel header and status-bar backdrop
			TEXT_BRAND: '#e2a0ff', // colours the improved update heading and divider
			TEXT_MUTED: '#b0b4cd', // colours trailing Settings details, the chat composer...
			TEXT_SUBTLE: '#b0b4cd', // colours Settings section headings, the chat online...
		},
		light: {
			BACKGROUND_BASE_LOW: '#ffffff', // colours the Inbox header and list, the Username and...
		},
	},
	raw: {
		BLUE_NEW_37: '#e2a0ff',
		BRAND_NEW_500_ALPHA_20: '#dc8eff4d',
		NEUTRAL_43: '#413568',
		YELLOW_300: '#e2a0ff',
	},
}

export default plugin({
	// Registering in preInit means a picked theme is ready before Discord draws anything
	preInit({ themes }) {
		themes.registerGroup('my-themes', {
			name: 'My Themes',
		})

		themes.registerTheme('my-themes', 'nova-prismatic', {
			name: 'Nova Prismatic',
			description: '',
			getColors: () => colors,
		})
	},
})
