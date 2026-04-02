# Reference Viewpoints: Login Screen

## Source: Login > Design of Login screen
- Check display of screen: Header, Title, Footer, Layout of items, State of each items, Position and format of Message area
  - Expected: Same as the designed spec

## Source: Login > Login by Google account
- Check the first time login when registered account is logging Google
  - Expected: Can login successfully even if not input username/password
- Check the first time login when other account is logging Google
  - Expected: Handle auto login or cannot login based on spec
- Check the first time login when not login Google by any user (PC)
  - Expected: Display Google login screen. Can login successfully after login Google by registered account
- Check the first time login by Google account but not added any GG account to device (Mobile)
  - Expected: Display Google login screen. Can login successfully after login Google by registered account
- Check the next time login when: Not expired login token + Registered account is logging Google
  - Expected: Auto login by Registered account
- Check the next time login when: Not expired login token + Registered account is not logging Google
  - Expected: Auto login by Registered account
- Check the next time login when: Expired login token + Registered account is logging Google
  - Expected: Cannot auto login. Display login page. Can login successfully with Registered account
- Check the next time login when: Expired login token + Registered account is not logging Google
  - Expected: Cannot auto login. Display login page. Can login successfully with Registered account
- Check the next time login after clear Cookies of browser
  - Expected: Cannot auto login. Display login page. Can login successfully with Registered account
- Check the next time login after Logout
  - Expected: Cannot auto login. Display login page. Can login successfully with Registered account
- Check the next time login on another Web browser
  - Expected: Cannot auto login. Display login page. Can login successfully with Registered account

## Source: Login > Other cases
- Login on multi devices
  - Expected: Can login/cannot login based on spec
- Log in multi accounts on 1 device
  - Expected: Can login/cannot login based on spec
- Login by special account: Deleted account, Inactive account, Block account
  - Expected: Cannot login by this account. Display corresponding error message
