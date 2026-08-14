export interface Lang {
  id: number;
  property_id?: number;
  lang: string;
  lang_short: string;
  default: number;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
}

export interface Property {
  id: number;
  partner_id?: number;
  name: string;
  alias: string;
  address?: string;
  longitude?: string | number | null;
  latitude?: string | number | null;
  weather_key?: string;
  weather_unit?: string;
  langs: Lang[];
  [key: string]: any;
}

export interface ObjectProfile {
  id: number;
  sort: number;
  object_name: string;
  object_icon: string | null;
  multi_lang: number;
  device_profile_id?: number;
  parent_id: number | null;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
  [key: string]: any;
}

export interface ObjectContent {
  id: number;
  device_profile_id?: number;
  object_profile_id?: number;
  object_field_id?: number;
  lang_id: number;
  sort?: number;
  object_field: string;
  object_field_name: string;
  object_field_type: string;
  object_value: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
  [key: string]: any;
}

export interface DeviceProfile {
  id: number;
  property_id?: number;
  theme_id?: number | null;
  profile_name: string;
  profile_menu?: string;
  path?: string;
  device_type?: number;
  property?: Property;
  object_profiles?: ObjectProfile[];
  object_contents?: ObjectContent[];
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
  [key: string]: any;
}

export interface Room {
  id: number;
  property_id?: number;
  name: string;
  checkin?: string | null;
  current_guest?: any;
  [key: string]: any;
}

export interface Device {
  id: number;
  property_id?: number;
  path?: string;
  ipv4?: string;
  hw_code?: string;
  license_key?: string;
  profile_id?: number;
  room_id?: number;
  mode?: number;
  property?: Property;
  room?: Room;
  profile?: DeviceProfile;
  [key: string]: any;
}