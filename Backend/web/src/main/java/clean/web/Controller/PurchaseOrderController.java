package clean.web.Controller;

import clean.web.Model.DTO.PurchaseOrderDTO;
import clean.web.Model.PurchaseOrder;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/order")
public class PurchaseOrderController {

    @PutMapping("/")
    public PurchaseOrder createPurchaseOrder(@RequestBody PurchaseOrderDTO purchaseOrderDTO){
        return null;
    }
}
