---
title: Panel admin management
description: Create separate accounts for colleagues and set each account's access according to the work it does.
---

If several people work with the panel, give each person their own account and open only the access they need. To create a new account, you must sign in with the owner account and the panel must have the [Plus plan](../plans/).

## Add admin

1. In “Configuration”, open the “Admins” tab.
2. Click “Add admin”.
3. Enter “Username” and “Password”.
4. In “Role”, choose “Operator” or “Viewer”. An operator can manage servers, services, tunnels and Tunnel Finder. A viewer can see their status.
5. If the viewer needs access to logs, turn on “Can see logs”.
6. Click “Add admin”.

![The “Add admin” window with the “Role” options](../../../assets/shots/en/panel-admins.png)

## Check the result

Find the new account in the “Admins” list and see its role. After the first sign-in, your colleague can change their password from [Account](../account/).

If the “Add admin” button is disabled, check the panel's license status. If you cannot see the “Admins” tab, you are probably signed in with an account other than the owner account.

## Next step

Before any major change, [back up the panel](../maintenance/).
