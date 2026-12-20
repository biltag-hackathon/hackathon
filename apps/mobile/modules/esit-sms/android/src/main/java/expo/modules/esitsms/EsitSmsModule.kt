package expo.modules.esitsms

import android.Manifest
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Telephony
import android.telephony.PhoneNumberUtils
import android.telephony.SmsManager
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class EsitSmsModule : Module() {
  private var gateway: String? = null
  private var registered: Context? = null
  private val number = Regex("""\+90\d{10}""")

  private val receiver = object : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
      val expected = gateway ?: return
      // JS verifies the account-bound Ed25519 signature before creating a card.
      CardStore.fromIntent(intent, expected)?.let { sendEvent("onCard", mapOf("body" to it)) }
    }
  }

  private fun shared(intent: Intent): String? {
    if (intent.action != Intent.ACTION_SEND || intent.type != "text/plain") return null
    val text = intent.getStringExtra(Intent.EXTRA_TEXT) ?: return null
    intent.removeExtra(Intent.EXTRA_TEXT)
    return text.take(8000)
  }

  @Synchronized
  private fun unlisten() {
    registered?.unregisterReceiver(receiver)
    registered = null
  }

  @Synchronized
  private fun listen(): Boolean {
    val context = appContext.reactContext ?: return false
    if (!BuildConfig.PILOT || gateway == null ||
      context.checkSelfPermission(Manifest.permission.RECEIVE_SMS) != PackageManager.PERMISSION_GRANTED) return false
    if (registered != null) return true
    val filter = IntentFilter(Telephony.Sms.Intents.SMS_RECEIVED_ACTION)
    if (Build.VERSION.SDK_INT >= 33) {
      context.registerReceiver(receiver, filter, Manifest.permission.BROADCAST_SMS, null, Context.RECEIVER_EXPORTED)
    } else {
      context.registerReceiver(receiver, filter, Manifest.permission.BROADCAST_SMS, null)
    }
    registered = context
    return true
  }

  override fun definition() = ModuleDefinition {
    Name("EsitSms")
    Events("onCard", "onShare")
    Constant("pilot") { BuildConfig.PILOT }
    Function("start") { line: String ->
      require(BuildConfig.PILOT && number.matches(line))
      gateway = line
      // Also keep cards that arrive while the app is closed, until "stop".
      appContext.reactContext?.let { CardStore.setGateway(it, line) }
      listen()
    }
    Function("stop") {
      gateway = null
      appContext.reactContext?.let { CardStore.setGateway(it, null) }
      unlisten()
    }
    Function("takeStored") {
      val context = appContext.reactContext
      if (!BuildConfig.PILOT || context == null) emptyList() else CardStore.take(context)
    }
    AsyncFunction("readInbox") { line: String, since: Double ->
      val context = requireNotNull(appContext.reactContext)
      require(BuildConfig.PILOT && number.matches(line))
      require(context.checkSelfPermission(Manifest.permission.READ_SMS) == PackageManager.PERMISSION_GRANTED)
      val found = mutableListOf<String>()
      // Only bodies that start like a card, from the gateway line, are read.
      context.contentResolver.query(
        Telephony.Sms.Inbox.CONTENT_URI,
        arrayOf(Telephony.Sms.ADDRESS, Telephony.Sms.BODY),
        "${Telephony.Sms.DATE} > ? AND ${Telephony.Sms.BODY} LIKE 'EAI1 %'",
        arrayOf(since.toLong().toString()),
        "${Telephony.Sms.DATE} DESC",
      )?.use { rows ->
        while (found.size < 100 && rows.moveToNext()) {
          val address = rows.getString(0) ?: continue
          val body = rows.getString(1) ?: continue
          @Suppress("DEPRECATION")
          if (PhoneNumberUtils.compare(address, line) && CardStore.isCard(body)) found.add(body)
        }
      }
      found.reversed()
    }
    // Text shared to the app (for example an SMS from Messages), read once.
    Function("sharedText") {
      appContext.currentActivity?.intent?.let { shared(it) }
    }
    OnNewIntent { intent -> shared(intent)?.let { sendEvent("onShare", mapOf("text" to it)) } }
    OnActivityEntersBackground { unlisten() }
    OnActivityEntersForeground { listen() }
    OnDestroy { unlisten() }
    AsyncFunction("sendApproved") { line: String, text: String ->
      val context = requireNotNull(appContext.reactContext)
      require(BuildConfig.PILOT && line == gateway && registered != null && number.matches(line))
      // An EAI command, or a short plain message for the SMS assistant.
      require(text.isNotBlank() && text.length <= 250)
      require(context.checkSelfPermission(Manifest.permission.SEND_SMS) == PackageManager.PERMISSION_GRANTED)
      @Suppress("DEPRECATION")
      val sms = if (Build.VERSION.SDK_INT >= 31) context.getSystemService(SmsManager::class.java) else SmsManager.getDefault()
      requireNotNull(sms)
      sms.sendMultipartTextMessage(line, null, sms.divideMessage(text), null, null)
    }
  }
}
