# MikoPBX

MikoPBX is a complete phone system: extensions, trunks to your phone provider, call groups, queues, voice menus,
conferences and recordings.

**First steps.** Sign in with the administrator from the outputs. Create extensions under Telephony, and your phone
provider under Routing, Telephony providers. Set up the extensions in desk phones or softphones: server is the address
of this installation, the password is shown at the extension.

**Ports.** Phones sign in on port 5060 (or encrypted on 5061), calls use the UDP ports 10000 to 10099, enough for
about 50 calls at the same time. They are private at first: publish them in the settings, on a private address for
phones in your own network or publicly for phones elsewhere. The numbers stay the same, so only one phone system fits
on a server.

**Security.** Phone systems on the internet are attacked all the time, and stolen passwords cost real money. Keep the
generated passwords, leave the protection against password guessing on, and ask your provider for a limit on call
costs and foreign numbers.

**Emergency calls.** Make sure that your provider passes on emergency calls with the right location, and keep another
way to call for help: the phone system does not work without power, internet or this server.

**Recordings.** Recording calls needs the consent of everybody in the call in many countries, including Germany.

**What is kept.** Settings are in the `config` volume, recordings, voice mails and call lists in `storage`.

The container may change its own network settings (NET_ADMIN) to block attackers, not those of the server. MikoPBX
offers paid modules in its own marketplace; the phone system works without them.

TLS ends at the shared ingress.

Licence: GPL-3.0-or-later (MikoPBX).
