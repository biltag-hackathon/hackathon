package expo.modules.esitsms

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.provider.Telephony
import org.json.JSONArray

/**
 * Keeps signed EşitAI cards that arrive while the app is closed, until JS reads
 * them. Only cards from the gateway the student switched on are kept; JS still
 * verifies every card's Ed25519 signature before showing it.
 */
object CardStore {
  private const val FILE = "esitai_sms"
  private const val LIMIT = 50

  fun isCard(body: String) = body.startsWith("EAI1 ") && body.length <= 2000 && body.contains("\n#")

  fun gateway(context: Context): String? =
    context.getSharedPreferences(FILE, Context.MODE_PRIVATE).getString("gateway", null)

  fun setGateway(context: Context, line: String?) {
    val prefs = context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit()
    if (line == null) prefs.remove("gateway").remove("cards") else prefs.putString("gateway", line)
    prefs.apply()
  }

  @Synchronized
  fun add(context: Context, body: String) {
    val prefs = context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
    val cards = JSONArray(prefs.getString("cards", "[]"))
    cards.put(body)
    while (cards.length() > LIMIT) cards.remove(0)
    prefs.edit().putString("cards", cards.toString()).apply()
  }

  @Synchronized
  fun take(context: Context): List<String> {
    val prefs = context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
    val cards = JSONArray(prefs.getString("cards", "[]"))
    prefs.edit().remove("cards").apply()
    return List(cards.length()) { cards.getString(it) }
  }

  /** The whole text of one received SMS when it is a card from the gateway, else null. */
  fun fromIntent(intent: Intent, expected: String): String? {
    if (intent.action != Telephony.Sms.Intents.SMS_RECEIVED_ACTION) return null
    val parts = Telephony.Sms.Intents.getMessagesFromIntent(intent) ?: return null
    if (parts.isEmpty() || parts.any { it.originatingAddress != expected }) return null
    val body = parts.joinToString("") { it.messageBody.orEmpty() }
    return if (isCard(body)) body else null
  }
}

/** Declared in the pilot manifest so cards are kept while the app is closed. */
class CardReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    val expected = CardStore.gateway(context) ?: return
    CardStore.fromIntent(intent, expected)?.let { CardStore.add(context, it) }
  }
}
