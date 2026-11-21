"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceType = void 0;
var ResourceType;
(function (ResourceType) {
    ResourceType["AVATAR"] = "avatar";
    ResourceType["CHAT_GROUP_AVATAR"] = "chat_group_avatar";
    ResourceType["ALBUM_COVER"] = "album_cover";
    ResourceType["PROFESSIONAL_PHOTO"] = "professional_photo";
    /** Comparte carpeta y permisos con la foto profesional, pero usa el pipeline de video. */
    ResourceType["PROFESSIONAL_VIDEO"] = "professional_video";
    ResourceType["GUEST_PHOTO"] = "guest_photo";
    ResourceType["GUEST_VIDEO"] = "guest_video";
    ResourceType["CHAT_IMAGE"] = "chat_image";
    ResourceType["CHAT_VIDEO"] = "chat_video";
    ResourceType["CHAT_AUDIO"] = "chat_audio";
    ResourceType["CHAT_DOCUMENT"] = "chat_document";
    ResourceType["IMAGE_STORY"] = "image_story";
    ResourceType["VIDEO_STORY"] = "video_story";
    ResourceType["PROFILE_REPORT_SCREENSHOT"] = "profile_report_screenshot";
})(ResourceType || (exports.ResourceType = ResourceType = {}));
