import React from 'react'

const UserAvatar = ({ name }) => {
    const AVATAR_COLORS = [
        "#F44336", "#E91E63", "#9C27B0", "#673AB7", "#3F51B5",
    ];

    const getAvatarColor = (name = "") => {
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
    };

    const initial = name.charAt(0).toUpperCase();
    const bgColor = getAvatarColor(name);

    return (
        <div
            aria-label={`Avatar de ${name}`}
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold select-none"
            style={{ backgroundColor: bgColor }}
        >
            {initial}
        </div>
    );
}

export default UserAvatar