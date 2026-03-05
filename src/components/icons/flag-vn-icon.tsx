type IconProps = {
  width?: number;
  height?: number;
  className?: string;
};

export function FlagVnIcon({ width = 24, height = 24, className }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g clipPath="url(#clip0_flag_vn)">
        <rect width="20" height="15" transform="translate(2 5)" fill="white" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2 5V20H22V5H2Z"
          fill="#E31D1C"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12.0396 14.988L8.82029 17.0349L9.9001 13.4517L7.60389 11.1107L10.7696 11.0415L12.1702 7.50412L13.4465 11.0882L16.6047 11.1434L14.2314 13.5273L15.3396 16.9361L12.0396 14.988Z"
          fill="#FFD221"
        />
      </g>
      <defs>
        <clipPath id="clip0_flag_vn">
          <rect
            width="20"
            height="15"
            fill="white"
            transform="translate(2 5)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
